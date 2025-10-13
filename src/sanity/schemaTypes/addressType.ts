import { defineField, defineType } from "sanity";
import {HomeIcon} from "@sanity/icons"

export const addressType = defineType(
    {
        title: "Address",
        name: "address",
        type: "document",
        icon: HomeIcon,
        fields: [defineField({
            name: "name",
            title: "address name",
            type: "string",
            description: "A friendly name for this address",
            validation: (Rule) => Rule.max(50).required()
        }),
        defineField({
            name: "email",
            title: "User Email",
            type: "email"
        }),
        defineField({
            name: "address",
            title: "Street address",
            description: "street address including apartment no",
            type: "string",
            validation: (Rule) => Rule.required().min(5).max(50)
        }),
        defineField({
            name: "city",
            title: "City Name",
            type: "string",
            validation: (Rule) => Rule.required().max(20)
        }),
        defineField({
            name: "state",
            title: "State",
            type: "string",
            description: "Two letter state code (e.g. NY, CA)",
            validation: (Rule) => Rule.required().length(2).uppercase(),
        }),
        defineField({
            name: "zip",
            title: "ZIP Code",
            type: "string",
            description: "Format: 12345 or 12345-6789",
            validation: (Rule) =>
                Rule.required()
                    .regex(/^\d{5}(-\d{4})?$/, {
                        name: "zipCode",
                        invert: false,
                    })
                    .custom((zip: string | undefined) => {
                        if (!zip) {
                            return "ZIP code is required";
                        }
                        if (!zip.match(/^\d{5}(-\d{4})?$/)) {
                            return "Please enter a valid ZIP code (e.g. 12345 or 12345-6789)";
                        }
                        return true;
                    }),
        }),
        defineField({
            name: "default",
            title: "Default Address",
            type: "boolean",
            description: "Is this the default shipping address?",
            initialValue: false,
        }),

        defineField({
            name: "createdAt",
            title: "Created At",
            type: "datetime",
            initialValue: () => new Date().toISOString(),
        }),
        ],
        preview: {
            select: {
                title: "name",
                address: "address",
                city: "city",
                state: "state",
                isDefault: "default"
            },
            prepare({ title, address, city, state, isDefault }) { // this is the only think that will be displayed
                return {
                    title: `${title} ${isDefault ? "(Default)" : ""}`,
                    subtitle: `${address}, ${city}, ${state}`,
                };
            },

        }
    }
)