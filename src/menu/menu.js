    import './menu.css'

    export default function loadMenu() {

        const drinks = [
            {
                name: 'Brewed Coffee',
                image: 'https://starbucks.ph/seed_data/HBRE_HotBrewedCoffee.jpg'
            },
            {
                name: 'Espresso',
                image: 'https://starbucks.ph/seed_data/HESP_FlatWhite.jpg'
            },
            {
                name: 'Blended Beverage',
                image: 'https://starbucks.ph/seed_data/FRAPCRE_ChocolateChipCreamFrappuccino.jpg'
            },
            {
                name: 'Teavana Tea',
                image: 'https://starbucks.ph/seed_data/HTEA_FullLeafBrewedTea.jpg'
            },
            {
                name: 'Starbucks Refreshener',
                image: 'https://starbuckscard.ph/sbcard-admin/storage/app/public/menu/350/JcFQU4To3OtyYWJl6YulVXDPa5u2pc7CikwNVQuc.jpeg'
            }
        ]

        function createDrink(drink) {
            const item = document.createElement('div');
            item.classList.add('menu__item');
            const img = document.createElement('img');
            img.classList.add('menu__image');
            img.src = drink.image;
            const name = document.createElement('p');
            name.classList.add('menu__name');
            name.textContent = drink.name;

            item.append(img, name);
            return item;
        }

        const content = document.querySelector('.content');
        const menuDiv = document.createElement('div');
        menuDiv.classList.add('menu');
        const title = document.createElement('h1');
        title.classList.add('menu__title');
        title.textContent = 'Menu';

        const grid = document.createElement('div');
        grid.classList.add('menu__grid');

        drinks.forEach(drink => {
            const item = createDrink(drink);
            grid.appendChild(item);
        });
        menuDiv.append(title, grid);
        content.append(menuDiv);
    }