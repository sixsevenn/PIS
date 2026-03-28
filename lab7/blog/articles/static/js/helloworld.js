var groupmates = [
    {   "name": "Василий",
        "group": "2258",
        "age": 19,
        "marks": [4, 3, 5, 2, 4]
    },
    {
        "name": "Сергей",
        "group": "2256",
        "age": 30,
        "marks": [4, 3, 5, 5, 4]
    },
    {
        "name": "Алина",
        "group": "2256",
        "age": 18,
        "marks": [3, 2, 3, 4, 3]
    },
    {
        "name": "Диана",
        "group": "2258",
        "age": 21,
        "marks": [3, 5, 4, 3, 5]
    },
    {
        "name": "Ярослав",
        "group": "2258",
        "age": 26,
        "marks": [5, 5, 5, 4, 5]
    }
];

var rpad = function(str, length) {
    str = str.toString();
    while (str.length < length) str = str + ' ';
    return str;
};

var printStudents = function(students) {
    console.log(rpad("Имя", 15), rpad("Группа", 8), rpad("Возраст", 8), rpad("Оценки", 20));
    for (var i = 0; i < students.length; i++) {
        console.log(
            rpad(students[i].name, 15),
            rpad(students[i].group, 8),
            rpad(students[i].age, 8),
            rpad(students[i].marks, 20)
        );
    }
    console.log('\n');
};

// Задание: фильтрация по группе
var filterByGroup = function(students, group) {
    return students.filter(function(s) { return s.group === group; });
};

printStudents(groupmates);

console.log("Группа 2256");
printStudents(filterByGroup(groupmates, "2256"));