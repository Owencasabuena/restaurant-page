import './contact.css'

export default function loadContact() {
    const sections = [
        {
            title: 'Customer Service',
            text: 'Need help with your Starbucks experience? Visit our Customer Service Site to find answers to frequently asked questions, connect via phone or live chat, or use our webform to send us a message.'
        }, 
        {
            title: 'Investor Relations',
            text: 'For inquiries related to stock ownership please submit a written inquiry through email to investorrelations@starbucks.com.'
        },
        {
            title: 'Partnership and Sponsorship Requests',
            text: 'If you have an exciting partnership or sponsorship you’d like us to consider, please send a detailed overview of the opportunity and your information to partnerships@starbucks.com.'
        }
    ]

    function createSection(section) {
        const sectionDiv = document.createElement('div');
        sectionDiv.classList.add('contact__section');
        const title = document.createElement('h2');
        title.classList.add('contact__section-title');
        title.textContent = section.title;
        const text = document.createElement('p');
        text.classList.add('contact__section-text');
        text.textContent = section.text;

        sectionDiv.append(title);
        sectionDiv.append(text);

        return sectionDiv;
    }

    const content = document.querySelector('.content');
    const contactDiv = document.createElement('div');
    contactDiv.classList.add('contact');
    const title = document.createElement('h1');
    title.classList.add('contact__title');
    title.textContent = 'Contact Us';

    contactDiv.append(title);
    sections.forEach(section => {
        const contactSection = createSection(section);
        contactDiv.append(contactSection);
    });

    content.append(contactDiv);
}