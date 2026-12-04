import type { GlobalConfig } from "payload";

export const Home: GlobalConfig = {
    slug: 'home',
    label: 'Forside',
    access: {
        read: () => true,
        update: ({ req }) => Boolean(req.user),
    },
    fields: [
        {
            name: 'layout',
            label: 'Innholdsblokker',
            type: 'blocks',
            blocks: [
                {
                    slug: 'featuredEvent',
                    labels: {
                        singular: 'Fremhevet filmkveld',
                        plural: 'Fremhevet filmkvelder',
                    },
                    fields: [
                        {
                            name: 'event',
                            label: 'Velg filmkveld',
                            type: 'relationship',
                            relationTo: 'events',
                            required: true,
                        },
                    ],
                },
                {
                    slug: 'selectedEvents',
                    labels: {
                        singular: 'Filmkveldblokk',
                        plural: 'Filmkveldblokker',
                    },
                    fields: [
                        {
                            name: 'heading',
                            label: 'Overskrift',
                            type: 'text',
                            required: true,
                        },
                        {
                            name: 'events',
                            label: 'Velg filmkvelder (maks tre)',
                            type: 'relationship',
                            relationTo: 'events',
                            hasMany: true,
                            required: true,
                            minRows: 1,
                            maxRows: 3,
                        }
                    ]
                },
                {
                    slug: 'selectedReviews',
                    labels: {
                        singular: 'Anmeldelsesblokk',
                        plural: 'Anmeldelsesblokker',
                    },
                    fields: [
                        {
                            name: 'heading',
                            label: 'Overskrift',
                            type: 'text',
                            required: true,
                        },
                        {
                            name: 'reviews',
                            label: 'Velg anmeldelser',
                            type: 'relationship',
                            relationTo: 'reviews',
                            hasMany: true,
                            required: true,
                        },
                    ],
                },
                {
                    slug: 'selectedArticles',
                    labels: {
                        singular: 'Artikkelblokk',
                        plural: 'Artikkelblokker',
                    },
                    fields: [
                        {
                            name: 'heading',
                            label: 'Overskrift',
                            type: 'text',
                            required: true,
                        },
                        {
                            name: 'articles',
                            label: 'Velg artikler',
                            type: 'relationship',
                            relationTo: 'articles',
                            hasMany: true,
                            required: true,
                        },
                    ],
                },
            ],
        },
    ],
}