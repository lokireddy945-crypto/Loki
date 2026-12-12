from typing import Callable

MODULES: dict[str, Callable] = {}

def register_module(name: str, handler: Callable) -> None:
    if name in MODULES:
        raise ValueError(f"Module already registered: {name}")
    MODULES[name] = handler

def dispatch(module: str, **payload) -> dict:
    handler = MODULES.get(module)
    if handler is None:
        return {"status": "not_configured", "module": module, "result": None}
    return handler(**payload)
