export type TodoType = {
import AddTodo from './AddTodo';
id: string;
title: string;
};
export type TodoProps = {
    todo: TodoType;
    handleDeleteTodo: Function;
};

export type TodosProps = {
    [x: string]: any;
    todo: TodoType[];
    handleDeleteTodo: Function;
};

export type AddTodoProps = {
    handleAddNewTodo: Function
};
