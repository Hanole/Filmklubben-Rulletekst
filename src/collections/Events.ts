import type { CollectionConfig } from "payload";

export const Events: CollectionConfig = {
  slug: "events",
  labels: {
    singular: "Filmkveld",
    plural: "Filmkvelder",
  },
  admin: {
    useAsTitle: "title",
  },
  versions: {
    drafts: true,
  },
  access: {
    read: ({ req }) => {
      if (req.user) {
        return true;
      }
      return {
        _status: {
          equals: "published",
        },
      };
    },
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },

  fields: [
    {
      name: "title",
      type: "text",
      label: "Tittel",
      required: true,
    },
    {
      name: "startsAt",
      label: "Dato og klokkeslett",
      type: "date",
      required: true,
      admin: {
        date: {
          pickerAppearance: "dayAndTime",
          displayFormat: "dd.MM.yyyy HH:mm",
          timeFormat: "HH:mm",
        },
      },
    },
    {
      name: "location",
      label: "Sted",
      type: "text",
      required: true,
    },
    {
      name: "teaser",
      type: "text",
      label: "Ingress",
      admin: {
        description: "Kort setning som visses under tittelen",
      },
    },
    {
      name: "ageLimit",
      type: "select",
      label: "Aldersgrense",
      required: true,
      options: [
        { label: "Tillatt for alle", value: "0" },
        { label: "6 år", value: "6" },
        { label: "9 år", value: "9" },
        { label: "12 år", value: "12" },
        { label: "15 år", value: "15" },
        { label: "18 år", value: "18" },
      ],
    },

    {
      name: "mainImage",
      type: "upload",
      relationTo: "media",
      label: "Hovedbilde",
    },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      admin: {
        description:
          "bruk små bokstaver og bindestrek, for eksempel: dune-part-2-er-sinnsykt-bra",
      },
    },
    {
      name: "content",
      label: "Om filmkvelden",
      type: "richText",
      required: true,
    },
  ],
};
