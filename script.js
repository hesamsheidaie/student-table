students = [
    {
        Name: 'Hesam',
        age: 22,
        field: 'Gravity',
        id: 1,
        favorite: false
    },
    {
        Name: 'Sam',
        age: 20,
        field: 'Gravity',
        id: 2,
        favorite: false
    },
    {
        Name: 'Sara',
        age: 23,
        field: 'Cosmology',
        id: 3,
        favorite: false
    },
    {
        Name: 'Reza',
        age: 19,
        field: 'Gravity',
        id: 4,
        favorite: false
    },
    {
        Name: 'Ali',
        age: 24,
        field: 'Cosmology',
        id: 5,
        favorite: false
    },
    {
        Name: 'Alireza',
        age: 22,
        field: 'Gravity',
        id: 6,
        favorite: false
    },
    {
        Name: 'Maryam',
        age: 18,
        field: 'Cosmology',
        id: 7,
        favorite: false
    },
    {
        Name: 'zynb',
        age: 20,
        field: 'Cosmology',
        id: 8,
        favorite: false
    },
    {
        Name: 'Tara',
        age: 25,
        field: 'Gravity',
        id: 9,
        favorite: false
    },
    {
        Name: 'Sorena',
        age: 20,
        field: 'Gravity',
        id: 10,
        favorite: false
    }
]

let tablebody = document.getElementById('table-body')
function studenttable(x) {
    tablebody.innerHTML = ''
    x.forEach((item) => {
        let tablerow = `
        <tr class=trclass>
         <td class='tdrow-name'>${item.Name}</td>
         <td class='tdrow-age'>${item.age}</td>
         <td class='tdrow-field'>${item.field}</td>
          <td class="tdrow-fav">
                <i class="fa fa-heart${item.favorite ? ' favorite' : ''}" onclick="toggleFavorite(${item.id})"></i>
            </td>
         <td><button type="button" class="btn-del" onclick='deletebtn(${item.id})'>Delete</button></td>
         </tr>`
        // console.log(tablerow)
        tablebody.innerHTML += tablerow;
    });
}
studenttable(students)
function inputvalue() {
    let input1 = document.getElementById('input1').value
    let input2 = document.getElementById('input2').value
    let input3 = document.getElementById('input3').value

    let inputobject = {
        Name: input1,
        age: input2,
        field: input3,
        id: students.length + 1,
        favorite: false
    }
    console.log(inputobject);

    if (input1 == '' || input2 == '') {
        alert('please fill the inputs');
        console.log(input1);
        console.log(input2);
        console.log(input3);
        return
    } else if (input3 == 'none') {
        alert('please choose your field')
    }
    else {


        students.push(inputobject);

        document.getElementById('input1').value = '';
        document.getElementById('input2').value = '';

    }
    tablebody.innerHTML = ''
    studenttable(students)
}


function afunction() {
    let ascending1 = document.getElementById("Ascending").value
    if (ascending1 == "Ascending") {
        let f2students = students.filter((a) => a.age)
        students.sort(function (a, b) {
            return a.age - b.age
        })
        studenttable(f2students)
        // console.log(f2students)
    }
}
function bfunction() {
    let Descending2 = document.getElementById("Descending").value
    if (Descending2 == "Descending") {
        let f3students = students.filter((a) => a.age)
        students.sort(function (a, b) {
            return b.age - a.age
        })
        studenttable(f3students)
        // console.log(f3students)
    }
}
function cfunction() {
    let fieldfilter = document.getElementById("field-filter").value
    if (fieldfilter == "field-filter") {
        let f4students = students.filter(
            (b) => {
                return b.field === 'Gravity'
            })
        console.log(f4students)
        studenttable(f4students)
    }
}

function dfunction() {
    let fieldfilter2 = document.getElementById("field-filter2").value
    if (fieldfilter2 == "field-filter2") {
        let f5students = students.filter(
            (i) => {
                return i.field === 'Cosmology'
            })
        // console.log(f5students)
        studenttable(f5students)
    }
}
function deletebtn(x) {
    students = students.filter(item => item.id !== x);
    studenttable(students)
}
function toggleFavorite(id) {
    let student = students.find(student => student.id === id);
    if (student) {
        student.favorite = !student.favorite;
    }
    studenttable(students);
}

function showFavorites() {
    let favoriteStudents = students.filter(student => student.favorite);
    studenttable(favoriteStudents);
}
function showAll() {
    studenttable(students);
}
studenttable(students);



