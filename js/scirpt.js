const burgers = document.querySelectorAll(".card__img"),
    burger = document.querySelector(".header__img")
console.log(burger, burgers);
burgers.forEach((value) => {
    value.addEventListener('click', () => {
        let oldSrc = value.getAttribute("src")
        burger.setAttribute("src", oldSrc)
    })
})
const colors = ['blue', 'red', 'green', 'white', 'black'],
    num = document.querySelector('.title')
console.log(num);

function lvl(zero = 0) {
    if (zero <= 20) {
        num.innerHTML = `${zero} LVL`
        num.style = `color:${colors[0]}`
        setTimeout(() => { lvl(zero += 1) }, 200)
    } else if (zero >= 20 && zero <= 40) {
        num.innerHTML = `${zero} LVL`
        num.style = `color:${colors[1]}`
        setTimeout(() => { lvl(zero += 1) }, 150)
    } if (zero >= 40 && zero <= 60) {
        num.innerHTML = `${zero} LVL`
        num.style = `color:${colors[2]}`
        setTimeout(() => { lvl(zero += 1) }, 100)
    } if (zero <= 80 && zero >= 60) {
        num.innerHTML = `${zero} LVL`
        num.style = `color:${colors[3]}`
        setTimeout(() => { lvl(zero += 1) }, 50)
    } if (zero <= 100 && zero >= 80) {
        num.innerHTML = `${zero} LVL`
        num.style = `color:${colors[4]}`
        setTimeout(() => { lvl(zero += 1) }, 20)
    }
}
lvl()

const products = {
    crazy: {
        id:1,
        name: "Crazy",
        price: 31000,
        amount: 0,
        img: "./images/burger_1.png",
        get Summ() {
            return this.price * this.amount
        }
    },
    light: {
        id:2,
        name: "light",
        price: 26000,
        amount: 0,
        img: "./images/burger_2.png",
        get Summ() {
            return this.price * this.amount
        }
    },
    cheeseburger: {
        id:3,
        name: "CheeseBurger",
        price: 29000,
        amount: 0,
        img: "./images/burger_3.png",
        get Summ() {
            return this.price * this.amount
        }
    },
    dburger: {
        id:4,
        name: "dBurger",
        price: 24000,
        amount: 0,
        img: "./images/burger_4.png",
        get Summ() {
            return this.price * this.amount
        }
    }
}
const btns = document.querySelectorAll('.card__shop')
btns.forEach(btn => {
    btn.addEventListener("click", (e) => {
        e.preventDefault()
        const parent = btn.closest('.card'),
            parentId = parent.getAttribute("id")
        products[parentId].amount++
        basketInfo()
    })
})
const basket = document.querySelector('.basket'),
    shop = document.querySelector('.shop'),
    basketClose = document.querySelector('.basket__close'),
    basketBox = document.querySelector('.basket__box'),
    shopItem = document.querySelector('.shop__item'),
    totalPrice = document.querySelector('.basket__total')
function getTotalPrice() {
    let total = 0
    for (const key in products) {
        total += products[key].Summ
    }
    return total
}
function basketInfo() {
    const productsArr = []
    for (const key in products) {
        const pk = products[key]
        const productCard = document.querySelector(`#${key}`)
        const span = productCard.querySelector('.card__item')

        if (pk.amount) {
            span.classList.add('active')
            span.innerHTML = pk.amount
            productsArr.unshift(pk)
            totalPrice.innerHTML = `${getTotalPrice()}`
            console.log("Umumiy narx:", getTotalPrice())
        } else {
            span.classList.remove('active')
        }
    }

    console.log(productsArr);
    basketBox.innerHTML = ""
    for (let i = 0; i < productsArr.length; i++) {
        basketBox.innerHTML += basketProduct(productsArr[i]) 
    }

    productsArr.length ? shopItem.classList.add("active") : shopItem.classList.remove("active")
    shopItem.innerHTML = productsArr.length
}

shop.addEventListener('click',()=>{
    basket.classList.add('active')
})
basketClose.addEventListener('click',()=>{
    basket.classList.remove('active')
})
function basketProduct(card) {
    const { img, Summ, name, amount, id } = card
    return `
        <div class="basket__card">
            <img class="basket__img" src="${img}" alt="">
            <div class="basket__info">
                <h2 class="basket__title">${name}</h2>
                <p class="basket__price">${Summ} sum</p>
            </div>
            <div class="basket__btns">
                <p class="basket__sym" onclick="decrement(${id})">-</p>
                <p class="basket__amount">${amount}</p>
                <p class="basket__sym" onclick="increment(${id})">+</p>
            </div>
        </div>    
    `
}

function decrement(id) {
    for (const key in products) {
        if (products[key].id == id) {
           products[key].amount--  
           basketInfo()
        }
    }
}

function increment(id) {
    for (const key in products) {
        if (products[key].id == id) {
           products[key].amount++  
           basketInfo()
        }
    }
}