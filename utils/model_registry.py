"""
Project Nexus

Public Model Identity Registry

Implements the public Alpha model generations (V1-V4) as defined in
docs/NEXUS MODEL IDENTITY.md. Normal users see only the public names;
internal provider/model mappings stay private.

Usage:
    from utils.model_registry import model_registry

    # Get public models for user-facing display
    model_registry.public_models()        # -> [{"id": "alpha-v4", "name": "Alpha - V4"}, ...]

    # Get backend config from public ID
    model_registry.get_backend_config("alpha-v4")  # -> "google/gemma-3-27b-it:free"

    # Get current default public model
    model_registry.default_model()        # -> "alpha-v4"

    # Check if a public model is available
    model_registry.is_available("alpha-v3")  # -> False (not configured)
"""

from dataclasses import dataclass
from typing import Optional

from utils.settings import settings


@dataclass(frozen=True)
class PublicModel:
    """A public model generation exposed to users."""
    id: str          # e.g. "alpha-v4"
    name: str        # e.g. "Alpha - V4"


#: Canonical ordering of public models (most capable first)
_PUBLIC_MODEL_ORDER = ["alpha-v4", "alpha-v3", "alpha-v2", "alpha-v1"]


class ModelRegistry:
    """Central registry for public model identity."""

    def __init__(self):
        self._registry: dict[str, str] = {}
        self._default: str = "alpha-v4"
        self._init_from_settings()

    def _init_from_settings(self) -> None:
        """Load registry from settings."""
        # Build registry from environment-driven config
        registry = {}

        alpha_map = {
            "alpha-v1": settings.model_alpha_v1,
            "alpha-v2": settings.model_alpha_v2,
            "alpha-v3": settings.model_alpha_v3,
            "alpha-v4": settings.model_alpha_v4,
        }

        for public_id, backend_config in alpha_map.items():
            if backend_config:
                registry[public_id] = backend_config

        self._registry = registry
        self._default = settings.default_public_model

        # Validate default exists
        if self._default not in self._registry:
            # Fall back to first available
            if registry:
                self._default = _PUBLIC_MODEL_ORDER[0]
            else:
                self._default = "alpha-v4"

    def public_models(self) -> list[PublicModel]:
        """Get all available public models in display order."""
        models = []

        for public_id in _PUBLIC_MODEL_ORDER:
            if public_id in self._registry:
                models.append(PublicModel(
                    id=public_id,
                    name=self._format_name(public_id),
                ))

        return models

    def _format_name(self, public_id: str) -> str:
        """Convert alpha-v4 to Alpha - V4."""
        version = public_id.replace("alpha-", "").upper()
        return f"Alpha - {version}"

    def get_backend_config(self, public_id: str) -> Optional[str]:
        """Get backend provider/model config from public ID."""
        return self._registry.get(public_id.lower())

    def get_public_id_from_backend(self, backend_config: str) -> Optional[str]:
        """Look up public ID from backend config (provider/model)."""
        backend_lower = backend_config.lower()
        for public_id, config in self._registry.items():
            if config.lower() == backend_lower:
                return public_id
        return None

    def default_model(self) -> str:
        """Get the current default public model ID."""
        return self._default

    def is_available(self, public_id: str) -> bool:
        """Check if a public model is configured and available."""
        return public_id.lower() in self._registry

    def available_count(self) -> int:
        """Number of available public models."""
        return len(self._registry)

    def to_public(self, backend_config: str) -> str:
        """Convert backend config to public name for display.

        If no public mapping exists, returns the backend config.
        """
        public_id = self.get_public_id_from_backend(backend_config)
        if public_id:
            return self._format_name(public_id)
        # Fallback: don't expose raw backend names
        return "Alpha - V4"

    def for_api_response(self) -> dict:
        """Format registry data for API responses."""
        return {
            "default": self.default_model(),
            "default_name": self._format_name(self._default),
            "available": [m.id for m in self.public_models()],
            "models": [
                {
                    "id": m.id,
                    "name": m.name,
                    "available": self.is_available(m.id),
                }
                for m in self.public_models()
            ],
        }


#: Singleton instance for use across Nexus
model_registry = ModelRegistry()
