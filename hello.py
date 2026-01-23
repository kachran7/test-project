#!/usr/bin/env python3
"""
A simple Hello World test program
"""

def greet(name="World"):
    """Return a greeting message"""
    return f"Hello, {name}!"

if __name__ == "__main__":
    print(greet())
    print(greet("GitHub"))
    print("This is a test project!")
