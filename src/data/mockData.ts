import { v4 as uuidv4 } from 'uuid';

export interface Player {
  id: string;
  name: string;
  club: string;
  age: number;
  position: string;
  victories: number;
  defeats: number;
  avatar: string;
  rating: number;
  badges: string[];
}

export interface Tournament {
  id: string;
  name: string;
  date: string;
  location: string;
  status: 'upcoming' | 'ongoing' | 'completed';
  category: string;
  participants: number;
  image: string;
}

export interface Match {
  id: string;
  tournamentId: string;
  player1: string;
  player2: string;
  score1: number | null;
  score2: number | null;
  date: string;
  court: string;
  status: 'scheduled' | 'in-progress' | 'completed';
  referee: string;
}

export interface ClubData {
  id: string;
  name: string;
  members: number;
  location: string;
  tournaments: number;
  winRate: number;
  logo: string;
}

export interface StatData {
  id: string;
  name: string;
  value: number;
  change: number;
  icon: string;
}

export const mockPlayers: Player[] = [
  {
    id: uuidv4(),
    name: 'Alexandre Dupont',
    club: 'Club Sportif de Lyon',
    age: 28,
    position: 'Attaquant',
    victories: 24,
    defeats: 8,
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    badges: ['MVP', 'Champion Régional', 'Meilleur buteur']
  },
  {
    id: uuidv4(),
    name: 'Sophie Martin',
    club: 'AS Marseille',
    age: 25,
    position: 'Milieu',
    victories: 18,
    defeats: 12,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    rating: 4.5,
    badges: ['Espoir', 'Technique d\'Or']
  },
  {
    id: uuidv4(),
    name: 'Thomas Bernard',
    club: 'Paris United',
    age: 32,
    position: 'Défenseur',
    victories: 30,
    defeats: 5,
    avatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    badges: ['Capitaine', 'Défenseur de l\'année', 'Champion National']
  },
  {
    id: uuidv4(),
    name: 'Émilie Rousseau',
    club: 'Bordeaux Sport',
    age: 23,
    position: 'Gardienne',
    victories: 15,
    defeats: 15,
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    rating: 4.3,
    badges: ['Révélation', 'Clean Sheets']
  }
];

export const mockTournaments: Tournament[] = [
  {
    id: uuidv4(),
    name: 'Coupe Nationale de Football',
    date: '2025-09-15',
    location: 'Paris',
    status: 'upcoming',
    category: 'Football',
    participants: 32,
    image: 'https://images.unsplash.com/photo-1602674535315-3f5b9b2788e2?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80'
  },
  {
    id: uuidv4(),
    name: 'Championnat Régional de Basket',
    date: '2025-08-30',
    location: 'Lyon',
    status: 'ongoing',
    category: 'Basketball',
    participants: 16,
    image: 'https://images.unsplash.com/photo-1519861531473-9200262188bf?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80'
  },
  {
    id: uuidv4(),
    name: 'Open de Tennis Indoor',
    date: '2025-10-05',
    location: 'Marseille',
    status: 'upcoming',
    category: 'Tennis',
    participants: 64,
    image: 'https://images.unsplash.com/photo-1614743758466-e569f4791116?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80'
  },
  {
    id: uuidv4(),
    name: 'Tournoi International de Handball',
    date: '2025-07-22',
    location: 'Montpellier',
    status: 'completed',
    category: 'Handball',
    participants: 12,
    image: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80'
  }
];

export const mockMatches: Match[] = [
  {
    id: uuidv4(),
    tournamentId: mockTournaments[0].id,
    player1: mockPlayers[0].name,
    player2: mockPlayers[1].name,
    score1: null,
    score2: null,
    date: '2025-09-15 14:00',
    court: 'Terrain A',
    status: 'scheduled',
    referee: 'Jean Dupuis'
  },
  {
    id: uuidv4(),
    tournamentId: mockTournaments[1].id,
    player1: mockPlayers[2].name,
    player2: mockPlayers[3].name,
    score1: 2,
    score2: 1,
    date: '2025-08-30 16:30',
    court: 'Salle Principale',
    status: 'in-progress',
    referee: 'Marie Leclerc'
  },
  {
    id: uuidv4(),
    tournamentId: mockTournaments[2].id,
    player1: mockPlayers[1].name,
    player2: mockPlayers[3].name,
    score1: null,
    score2: null,
    date: '2025-10-05 10:15',
    court: 'Court Central',
    status: 'scheduled',
    referee: 'Pierre Moreau'
  },
  {
    id: uuidv4(),
    tournamentId: mockTournaments[3].id,
    player1: mockPlayers[0].name,
    player2: mockPlayers[2].name,
    score1: 3,
    score2: 2,
    date: '2025-07-22 18:00',
    court: 'Gymnase Municipal',
    status: 'completed',
    referee: 'Sophie Blanc'
  }
];

export const mockClubs: ClubData[] = [
  {
    id: uuidv4(),
    name: 'Club Sportif de Lyon',
    members: 250,
    location: 'Lyon',
    tournaments: 15,
    winRate: 68,
    logo: 'https://images.unsplash.com/photo-1584285375232-d9842820bed7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: uuidv4(),
    name: 'AS Marseille',
    members: 210,
    location: 'Marseille',
    tournaments: 12,
    winRate: 54,
    logo: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: uuidv4(),
    name: 'Paris United',
    members: 300,
    location: 'Paris',
    tournaments: 20,
    winRate: 75,
    logo: 'https://images.unsplash.com/photo-1568215831244-cfd6d448a2c6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: uuidv4(),
    name: 'Bordeaux Sport',
    members: 175,
    location: 'Bordeaux',
    tournaments: 8,
    winRate: 62,
    logo: 'https://images.unsplash.com/photo-1518091043644-c1d4457512c6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
  }
];

export const mockStats: StatData[] = [
  {
    id: uuidv4(),
    name: 'Tournois',
    value: 24,
    change: 8,
    icon: 'trophy'
  },
  {
    id: uuidv4(),
    name: 'Joueurs',
    value: 348,
    change: 12,
    icon: 'users'
  },
  {
    id: uuidv4(),
    name: 'Matchs',
    value: 156,
    change: -5,
    icon: 'calendar'
  },
  {
    id: uuidv4(),
    name: 'Clubs',
    value: 42,
    change: 3,
    icon: 'home'
  }
];

export const mockChartData = {
  tournaments: {
    labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'],
    datasets: [
      {
        label: 'Nombre de tournois',
        data: [2, 3, 5, 4, 6, 8, 7, 9, 6, 5, 4, 3],
        borderColor: '#007BFF',
        backgroundColor: 'rgba(0, 123, 255, 0.2)',
        tension: 0.4
      }
    ]
  },
  players: {
    labels: ['Foot', 'Basket', 'Tennis', 'Handball', 'Volley'],
    datasets: [
      {
        label: 'Joueurs par sport',
        data: [120, 80, 95, 60, 45],
        backgroundColor: [
          'rgba(255, 99, 132, 0.6)',
          'rgba(54, 162, 235, 0.6)',
          'rgba(255, 206, 86, 0.6)',
          'rgba(75, 192, 192, 0.6)',
          'rgba(153, 102, 255, 0.6)'
        ],
        borderWidth: 1
      }
    ]
  }
};
