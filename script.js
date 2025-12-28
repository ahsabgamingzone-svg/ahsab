// script.js

// Sample data for properties
const properties = [
    {
        id: 1,
        name: "Modern Apartment in Downtown",
        price: "$500,000",
        image: "https://via.placeholder.com/300x200?text=Apartment+1",
    },
    {
        id: 2,
        name: "Luxury Villa with Sea View",
        price: "$1,200,000",
        image: "https://via.placeholder.com/300x200?text=Villa+1",
    },
    {
        id: 3,
        name: "Cozy Cottage in the Countryside",
        price: "$250,000",
        image: "https://via.placeholder.com/300x200?text=Cottage+1",
    },
    {
        id: 4,
        name: "City Studio Apartment",
        price: "$350,000",
        image: "https://via.placeholder.com/300x200?text=Studio+1",
    },
    {
        id: 5,
        name: "Spacious Family Home",
        price: "$800,000",
        image: "https://via.placeholder.com/300x200?text=Family+Home",
    },
];

// Function to display properties
function displayProperties(properties) {
    const propertyList = document.getElementById('property-list');
    propertyList.innerHTML = '';
    properties.forEach(property => {
        const propertyCard = document.createElement('div');
        propertyCard.classList.add('property-card');
        propertyCard.innerHTML = `
            <img src="${property.image}" alt="${property.name}">
            <h3>${property.name}</h3>
            <p>${property.price}</p>
        `;
        propertyList.appendChild(propertyCard);
    });
}

// Function to search properties
function searchProperties() {
    const searchTerm = document.getElementById('search').value.toLowerCase();
    const filteredProperties = properties.filter(property =>
        property.name.toLowerCase().includes(searchTerm)
    );
    displayProperties(filteredProperties);
}

// Initial display of all properties
displayProperties(properties);
