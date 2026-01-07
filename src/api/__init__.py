# api/__init__.py

"""
API Package Initialization

This file makes the 'api' directory a Python package.
You can expose key functions or classes here for easier imports.
"""

# Import the main function(s) from backend_bridge
from .backend_bridge import process_query

# Define what gets exported when someone does `from api import ...`
__all__ = ["process_query"]