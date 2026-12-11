import pytest

from task_manager import add_task, list_tasks, remove_task


def test_add_task():
    tasks = []

    add_task(tasks, "Learn GitHub Actions")

    assert tasks == ["Learn GitHub Actions"]


def test_add_task_rejects_empty_title():
    with pytest.raises(ValueError):
        add_task([], "   ")


def test_remove_task():
    tasks = ["Learn Python"]

    result = remove_task(tasks, "Learn Python")

    assert result is True
    assert tasks == []


def test_remove_missing_task():
    assert remove_task([], "Missing task") is False


def test_list_tasks_returns_copy():
    tasks = ["Learn Poetry"]

    result = list_tasks(tasks)
    result.append("Another task")

    assert tasks == ["Learn Poetry"]
