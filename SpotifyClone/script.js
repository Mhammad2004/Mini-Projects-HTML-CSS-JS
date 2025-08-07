const trendingContainer = document.getElementById('trending');
const artistsContainer = document.getElementById('artists');
const albumsContainer = document.getElementById('albums');
const radioContainer = document.getElementById('radio');
const chartsContainer = document.getElementById('charts');
const dinersContainer = document.getElementById('diners');

const trendingData = [
    {
        title: 'Top Hits',
        subtitle: 'Best of 2025',
        image: 'https://i.scdn.co/image/ab67706f000000023bf2b2c9e0f9db7f3e5efdf0'
    },
    {
        title: 'Workout Mix',
        subtitle: 'Pump up!',
        image: 'https://i.scdn.co/image/ab67706f00000002457b6e1d82cc1ab5fc1f7011'
    },
    {
        title: 'Chill Vibes',
        subtitle: 'Relax & unwind',
        image: 'https://i.scdn.co/image/ab67706f0000000278c2e6a50f875db1f5c3e3f8'
    },
    {
        title: 'Chill Vibes',
        subtitle: 'Relax & unwind',
        image: 'https://i.scdn.co/image/ab67706f0000000278c2e6a50f875db1f5c3e3f8'
    }
    ,
    {
        title: 'Chill Vibes',
        subtitle: 'Relax & unwind',
        image: 'https://i.scdn.co/image/ab67706f0000000278c2e6a50f875db1f5c3e3f8'
    },
    {
        title: 'Chill Vibes',
        subtitle: 'Relax & unwind',
        image: 'https://i.scdn.co/image/ab67706f0000000278c2e6a50f875db1f5c3e3f8'
    },
    {
        title: 'Chill Vibes',
        subtitle: 'Relax & unwind',
        image: 'https://i.scdn.co/image/ab67706f0000000278c2e6a50f875db1f5c3e3f8'
    },
    {
        title: 'Chill Vibes',
        subtitle: 'Relax & unwind',
        image: 'https://i.scdn.co/image/ab67706f0000000278c2e6a50f875db1f5c3e3f8'
    },
    {
        title: 'Chill Vibes',
        subtitle: 'Relax & unwind',
        image: 'https://i.scdn.co/image/ab67706f0000000278c2e6a50f875db1f5c3e3f8'
    }
];
const albumsData = [
    {
        title: 'Top Hits',
        subtitle: 'Best of 2025',
        image: 'https://i.scdn.co/image/ab67706f000000023bf2b2c9e0f9db7f3e5efdf0'
    },
    {
        title: 'Workout Mix',
        subtitle: 'Pump up!',
        image: 'https://i.scdn.co/image/ab67706f00000002457b6e1d82cc1ab5fc1f7011'
    },
    {
        title: 'Chill Vibes',
        subtitle: 'Relax & unwind',
        image: 'https://i.scdn.co/image/ab67706f0000000278c2e6a50f875db1f5c3e3f8'
    },
    {
        title: 'Chill Vibes',
        subtitle: 'Relax & unwind',
        image: 'https://i.scdn.co/image/ab67706f0000000278c2e6a50f875db1f5c3e3f8'
    }
    ,
    {
        title: 'Chill Vibes',
        subtitle: 'Relax & unwind',
        image: 'https://i.scdn.co/image/ab67706f0000000278c2e6a50f875db1f5c3e3f8'
    },
    {
        title: 'Chill Vibes',
        subtitle: 'Relax & unwind',
        image: 'https://i.scdn.co/image/ab67706f0000000278c2e6a50f875db1f5c3e3f8'
    },
    {
        title: 'Chill Vibes',
        subtitle: 'Relax & unwind',
        image: 'https://i.scdn.co/image/ab67706f0000000278c2e6a50f875db1f5c3e3f8'
    },
    {
        title: 'Chill Vibes',
        subtitle: 'Relax & unwind',
        image: 'https://i.scdn.co/image/ab67706f0000000278c2e6a50f875db1f5c3e3f8'
    },
    {
        title: 'Chill Vibes',
        subtitle: 'Relax & unwind',
        image: 'https://i.scdn.co/image/ab67706f0000000278c2e6a50f875db1f5c3e3f8'
    }
];
const radioData = [
    {
        title: 'Top Hits',
        subtitle: 'Best of 2025',
        image: 'https://i.scdn.co/image/ab67706f000000023bf2b2c9e0f9db7f3e5efdf0'
    },
    {
        title: 'Workout Mix',
        subtitle: 'Pump up!',
        image: 'https://i.scdn.co/image/ab67706f00000002457b6e1d82cc1ab5fc1f7011'
    },
    {
        title: 'Chill Vibes',
        subtitle: 'Relax & unwind',
        image: 'https://i.scdn.co/image/ab67706f0000000278c2e6a50f875db1f5c3e3f8'
    },
    {
        title: 'Chill Vibes',
        subtitle: 'Relax & unwind',
        image: 'https://i.scdn.co/image/ab67706f0000000278c2e6a50f875db1f5c3e3f8'
    }
    ,
    {
        title: 'Chill Vibes',
        subtitle: 'Relax & unwind',
        image: 'https://i.scdn.co/image/ab67706f0000000278c2e6a50f875db1f5c3e3f8'
    },
    {
        title: 'Chill Vibes',
        subtitle: 'Relax & unwind',
        image: 'https://i.scdn.co/image/ab67706f0000000278c2e6a50f875db1f5c3e3f8'
    },
    {
        title: 'Chill Vibes',
        subtitle: 'Relax & unwind',
        image: 'https://i.scdn.co/image/ab67706f0000000278c2e6a50f875db1f5c3e3f8'
    },
    {
        title: 'Chill Vibes',
        subtitle: 'Relax & unwind',
        image: 'https://i.scdn.co/image/ab67706f0000000278c2e6a50f875db1f5c3e3f8'
    },
    {
        title: 'Chill Vibes',
        subtitle: 'Relax & unwind',
        image: 'https://i.scdn.co/image/ab67706f0000000278c2e6a50f875db1f5c3e3f8'
    }
];
const chartsData = [
    {
        title: 'Top Hits',
        subtitle: 'Best of 2025',
        image: 'https://i.scdn.co/image/ab67706f000000023bf2b2c9e0f9db7f3e5efdf0'
    },
    {
        title: 'Workout Mix',
        subtitle: 'Pump up!',
        image: 'https://i.scdn.co/image/ab67706f00000002457b6e1d82cc1ab5fc1f7011'
    },
    {
        title: 'Chill Vibes',
        subtitle: 'Relax & unwind',
        image: 'https://i.scdn.co/image/ab67706f0000000278c2e6a50f875db1f5c3e3f8'
    },
    {
        title: 'Chill Vibes',
        subtitle: 'Relax & unwind',
        image: 'https://i.scdn.co/image/ab67706f0000000278c2e6a50f875db1f5c3e3f8'
    }
    ,
    {
        title: 'Chill Vibes',
        subtitle: 'Relax & unwind',
        image: 'https://i.scdn.co/image/ab67706f0000000278c2e6a50f875db1f5c3e3f8'
    },
    {
        title: 'Chill Vibes',
        subtitle: 'Relax & unwind',
        image: 'https://i.scdn.co/image/ab67706f0000000278c2e6a50f875db1f5c3e3f8'
    },
    {
        title: 'Chill Vibes',
        subtitle: 'Relax & unwind',
        image: 'https://i.scdn.co/image/ab67706f0000000278c2e6a50f875db1f5c3e3f8'
    },
    {
        title: 'Chill Vibes',
        subtitle: 'Relax & unwind',
        image: 'https://i.scdn.co/image/ab67706f0000000278c2e6a50f875db1f5c3e3f8'
    },
    {
        title: 'Chill Vibes',
        subtitle: 'Relax & unwind',
        image: 'https://i.scdn.co/image/ab67706f0000000278c2e6a50f875db1f5c3e3f8'
    }
];
const dinersData = [
    {
        title: 'Top Hits',
        subtitle: 'Best of 2025',
        image: 'https://i.scdn.co/image/ab67706f000000023bf2b2c9e0f9db7f3e5efdf0'
    },
    {
        title: 'Workout Mix',
        subtitle: 'Pump up!',
        image: 'https://i.scdn.co/image/ab67706f00000002457b6e1d82cc1ab5fc1f7011'
    },
    {
        title: 'Chill Vibes',
        subtitle: 'Relax & unwind',
        image: 'https://i.scdn.co/image/ab67706f0000000278c2e6a50f875db1f5c3e3f8'
    },
    {
        title: 'Chill Vibes',
        subtitle: 'Relax & unwind',
        image: 'https://i.scdn.co/image/ab67706f0000000278c2e6a50f875db1f5c3e3f8'
    }
    ,
    {
        title: 'Chill Vibes',
        subtitle: 'Relax & unwind',
        image: 'https://i.scdn.co/image/ab67706f0000000278c2e6a50f875db1f5c3e3f8'
    },
    {
        title: 'Chill Vibes',
        subtitle: 'Relax & unwind',
        image: 'https://i.scdn.co/image/ab67706f0000000278c2e6a50f875db1f5c3e3f8'
    },
    {
        title: 'Chill Vibes',
        subtitle: 'Relax & unwind',
        image: 'https://i.scdn.co/image/ab67706f0000000278c2e6a50f875db1f5c3e3f8'
    },
    {
        title: 'Chill Vibes',
        subtitle: 'Relax & unwind',
        image: 'https://i.scdn.co/image/ab67706f0000000278c2e6a50f875db1f5c3e3f8'
    },
    {
        title: 'Chill Vibes',
        subtitle: 'Relax & unwind',
        image: 'https://i.scdn.co/image/ab67706f0000000278c2e6a50f875db1f5c3e3f8'
    }
];

const artistsData = [
    {
        title: 'Taylor Swift',
        subtitle: 'Pop, Country',
        image: 'https://i.scdn.co/image/ab6761610000517416f4f1b84c8a350389d2aa4b'
    },
    {
        title: 'Drake',
        subtitle: 'Hip-Hop',
        image: 'https://i.scdn.co/image/ab67616100005174b63b8a1e2f03b2ddc7baf54c'
    },
    {
        title: 'The Weeknd',
        subtitle: 'R&B',
        image: 'https://i.scdn.co/image/ab67616100005174e11c5b2e9b2b3fd4b33a8f7c'
    },
    {
        title: 'The Weeknd',
        subtitle: 'R&B',
        image: 'https://i.scdn.co/image/ab67616100005174e11c5b2e9b2b3fd4b33a8f7c'
    },
    {
        title: 'The Weeknd',
        subtitle: 'R&B',
        image: 'https://i.scdn.co/image/ab67616100005174e11c5b2e9b2b3fd4b33a8f7c'
    },
    {
        title: 'The Weeknd',
        subtitle: 'R&B',
        image: 'https://i.scdn.co/image/ab67616100005174e11c5b2e9b2b3fd4b33a8f7c'
    },
    {
        title: 'The Weeknd',
        subtitle: 'R&B',
        image: 'https://i.scdn.co/image/ab67616100005174e11c5b2e9b2b3fd4b33a8f7c'
    },
    {
        title: 'The Weeknd',
        subtitle: 'R&B',
        image: 'https://i.scdn.co/image/ab67616100005174e11c5b2e9b2b3fd4b33a8f7c'
    }
];

function createCard({ title, subtitle, image }) {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
            <img src="${image}" alt="${title}" />
            <div class="card-title">${title}</div>
            <div class="card-subtitle">${subtitle}</div>`;
    return card;
}

trendingData.forEach(item => trendingContainer.appendChild(createCard(item)));
artistsData.forEach(item => artistsContainer.appendChild(createCard(item)));
artistsData.forEach(item => albumsContainer.appendChild(createCard(item)));
artistsData.forEach(item => radioContainer.appendChild(createCard(item)));
artistsData.forEach(item => chartsContainer.appendChild(createCard(item)));
artistsData.forEach(item => dinersContainer.appendChild(createCard(item)));