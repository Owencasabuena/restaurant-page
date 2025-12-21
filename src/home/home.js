import './home.css'

export default function loadHome() {

    const features = [
        {
            title: 'Share joy with an eGift',
            text: 'Treat your favorite people to their favorite things with a Starbucks eGift. No wrapping required.',
            image: 'https://content-prod-live.cert.starbucks.com/binary/v2/asset/137-104916.jpg'
        },
        {
            title: 'Bring a little joy along',
            text: "Travel day’s a treat with your holiday favorites in hand. Just use the Starbucks® app to order ahead at a café near your gate, then pick up and fly.",
            image: 'https://content-prod-live.cert.starbucks.com/binary/v2/asset/137-103412.jpg'
        },
        {
            title: 'Starbucks for Life heads to Milan',
            text: "It’s another week of Starbucks for Life Merrython! Collect Prize Plays for chances to win free treats. Launch the game and you could win our grand prize: Starbucks for Life*.",
            image: 'https://content-prod-live.cert.starbucks.com/binary/v2/asset/137-104701.jpg'
        },
        {
            title: 'Holiday classics to gift and share',
            text: 'A new expression of our beloved Starbucks® Christmas Blonde Roast with notes of spiced orange and fig compote, and classic Starbucks® Christmas Blend with notes of spiced chocolate and spruce tips.',
            image: 'https://content-prod-live.cert.starbucks.com/binary/v2/asset/137-103480.jpg'
        },
        {
            title: 'Our gift to you',
            text: "Make the season merrier with a free handcrafted drink with purchase. It’s our treat during your first week as a Starbucks® Rewards member.**",
            image: 'https://content-prod-live.cert.starbucks.com/binary/v2/asset/137-103124.jpg'
        },
    ]

    function createFeature(feature, reverse = false) {
        const featureDiv = document.createElement('div');
        if(reverse) {
            featureDiv.classList.add('home-feature--reverse');
        } else {
            featureDiv.classList.add('home-feature');
        }
        const imgDiv = document.createElement('div');
        imgDiv.classList.add('home-feature__image');
        const img = document.createElement('img');
        img.src = feature.image;
        imgDiv.appendChild(img);


        const contentDiv = document.createElement('div');
        contentDiv.classList.add('home-feature__content');
        const title = document.createElement('h2');
        title.classList.add('home-feature__title');
        title.textContent = feature.title;
        const text = document.createElement('p');
        text.classList.add('home-feature__text');
        text.textContent = feature.text;

        contentDiv.append(title);
        contentDiv.append(text);

        featureDiv.append(imgDiv);
        featureDiv.append(contentDiv);

        return featureDiv;
    }
    
    const content = document.querySelector('.content');
    const heroDiv = document.createElement('div');
    heroDiv.classList.add('home-hero');
    heroDiv.style.backgroundImage = `url('https://starbuckscard.ph/sbcard-admin/storage/app/public/banners/ZuzfVGHEBMKCvF7moDXMsZP5z9rBAReyt3kjlBsN.jpeg')`;
    content.appendChild(heroDiv);

    features.forEach((feature, index) => {
        const reverse = index % 2 !== 0;
        const featureSection = createFeature(feature, reverse);
        content.appendChild(featureSection);
    });
}