let title = document.getElementById('title');
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let category = document.getElementById('category');
let submit = document.getElementById('submit');

let mood = 'create';
let tmp;

function getTotal() {
    if (price.value != '') {
        let result = (+price.value + +taxes.value + +ads.value) - +discount.value;
        total.innerHTML = result;
        total.style.background = '#040';
    } else {
        total.innerHTML = '';
        total.style.background = 'rgb(163, 15, 45)';
    }
}

let dataPru;
if (localStorage.product != null) {
    dataPru = JSON.parse(localStorage.product);
} else {
    dataPru = [];
}

submit.onclick = function () {
    let newPro = {
        title: title.value.trim() != '' ? title.value.trim().toLowerCase() : '',
        price: price.value,
        taxes: taxes.value,
        ads: ads.value,
        discount: discount.value,
        total: total.innerHTML,
        count: count.value ? count.value : 1,
        category: category.value.trim() != '' ? category.value.trim().toLowerCase() : '',
    };

    if (newPro.title != '' && newPro.price != '' && newPro.category != '') {
        if (mood === 'create') {
            if (newPro.count > 1) {
                for (let i = 0; i < newPro.count; i++) {
                    dataPru.push(newPro);
                }
            } else {
                dataPru.push(newPro);
            }
        } else {
            dataPru[tmp] = newPro;
            mood = 'create';
            submit.innerHTML = 'create';
            count.style.display = 'block';
        }
        cleardata();
    }

    localStorage.setItem('product', JSON.stringify(dataPru));
    showData();
};

function cleardata() {
    title.value = '';
    price.value = '';
    taxes.value = '';
    ads.value = '';
    discount.value = '';
    total.innerHTML = '';
    count.value = '';
    category.value = '';
    total.style.background = 'rgb(163, 15, 45)';
}

function showData() {
    getTotal();
    let table = '';
    for (let i = 0; i < dataPru.length; i++) {
        if (dataPru[i]) {
            table += `
            <tr>
                <td>${i + 1}</td>
                <td>${dataPru[i].title || ''}</td>
                <td>${dataPru[i].price || ''}</td>
                <td>${dataPru[i].taxes || ''}</td>
                <td>${dataPru[i].ads || ''}</td>
                <td>${dataPru[i].discount || ''}</td>
                <td>${dataPru[i].total || ''}</td>
                <td>${dataPru[i].category || ''}</td>
                <td><button onclick='updatedata(${i})' id="update">update</button></td>
                <td><button onclick='deletedata(${i})' id="delete">delete</button></td>
            </tr>`;
        }
    }

    document.getElementById('tbody').innerHTML = table;

    let btnDelete = document.getElementById('deleteAll');
    if (dataPru.length > 0) {
        btnDelete.innerHTML = `<button onclick="deleteAll()">delete All (${dataPru.length})</button>`;
    } else {
        btnDelete.innerHTML = '';
    }
}
showData();

function deletedata(i) {
    dataPru.splice(i, 1);
    localStorage.product = JSON.stringify(dataPru);
    showData();
}

function deleteAll() {
    localStorage.clear();
    dataPru = [];
    showData();
}

function updatedata(i) {
    title.value = dataPru[i].title;
    price.value = dataPru[i].price;
    taxes.value = dataPru[i].taxes;
    ads.value = dataPru[i].ads;
    discount.value = dataPru[i].discount;
    category.value = dataPru[i].category;
    getTotal();
    count.style.display = 'none';
    submit.innerHTML = 'update';
    mood = 'update';
    tmp = i;
    scroll({
        top: 0,
        behavior: 'smooth'
    });
}

let searchMood = 'title';

function getSearchMood(id) {
    let search = document.getElementById('search');
    if (id == 'searchtitle') {
        searchMood = 'title';
        search.placeholder = "search by title";
    } else {
        searchMood = 'category';
        search.placeholder = "search by category";
    }
    search.focus();
    search.value = "";
    showData();
}

function searchData(value) {
    let table = '';
    for (let i = 0; i < dataPru.length; i++) {
        if (dataPru[i]) {
            if (searchMood == 'title') {
                if (dataPru[i].title && dataPru[i].title.includes(value.toLowerCase())) {
                    table += `
                    <tr>
                        <td>${i + 1}</td>
                        <td>${dataPru[i].title}</td>
                        <td>${dataPru[i].price}</td>
                        <td>${dataPru[i].taxes}</td>
                        <td>${dataPru[i].ads}</td>
                        <td>${dataPru[i].discount}</td>
                        <td>${dataPru[i].total}</td>
                        <td>${dataPru[i].category}</td>
                        <td><button onclick='updatedata(${i})' id="update">update</button></td>
                        <td><button onclick='deletedata(${i})' id="delete">delete</button></td>
                    </tr>`;
                }
            } else {
                if (dataPru[i].category && dataPru[i].category.includes(value.toLowerCase())) {
                    table += `
                    <tr>
                        <td>${i + 1}</td>
                        <td>${dataPru[i].title}</td>
                        <td>${dataPru[i].price}</td>
                        <td>${dataPru[i].taxes}</td>
                        <td>${dataPru[i].ads}</td>
                        <td>${dataPru[i].discount}</td>
                        <td>${dataPru[i].total}</td>
                        <td>${dataPru[i].category}</td>
                        <td><button onclick='updatedata(${i})' id="update">update</button></td>
                        <td><button onclick='deletedata(${i})' id="delete">delete</button></td>
                    </tr>`;
                }
            }
        }
    }
    document.getElementById('tbody').innerHTML = table;
}