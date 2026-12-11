def add_task(tasks: list[str], title: str) -> None:
    """Add a task, rejecting empty titles."""
    if not title.strip():
        raise ValueError("Task title cannot be empty.")

    tasks.append(title.strip())


def remove_task(tasks: list[str], title: str) -> bool:
    """Remove a task and report whether it existed."""
    try:
        tasks.remove(title)
        return True
    except ValueError:
        return False


def list_tasks(tasks: list[str]) -> list[str]:
    """Return a copy of the task list."""
    return tasks.copy()
