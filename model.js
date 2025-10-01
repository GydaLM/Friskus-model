const model = {
    app: {
        currentPage: 'main',
        currentUser: '',
    },
    viewState: {
        registerActivity: {
            title: '',
            description: '',
            category: '',
            time: '',
            difficulty: '',
            place: '',
            participants: '',
            picture: '',
        },
        showActivity: {
            stars: '',
            comments: '',
        },
        sideBar: {
            search: '',
            category: '',
            time: '',
            difficulty: '',
            rank: '',
            place: '',
            participants: '',
        },
    },
    data: {
        registeredUsers: [
            {userID: 1, name: 'Marie', img: '', favorites: [3], activitiesID: [1],},
            {userID: 2, name: 'Bjarne', img: '', favorites: [1], activitiesID: [3],},
            ],
        registeredActivities: [
            {
            activityID: 1,
            title: 'Klatring i fjell',
            description: 'Ta en tur i fjellet og klatre opp en bratt bakke', 
            category: 'Klatring',
            time: '1t30m',
            difficulty: 'moderate',
            place: 'Fjellet',
            participants: null,
            picture: '',
            starAverage: null,
            comments: [
                {userID: '', comment: '', stars: null,},
                {userID: '', comment: '', stars: null,},
            ],
            },
        ]
    },


}