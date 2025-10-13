import { defineField, defineType } from "sanity";
import {TagIcon} from "@sanity/icons"

export const categoryType = defineType({
    title: "category",
    name: "category",
    type: "document",
    icon: TagIcon,
    fields: [
        defineField( // one of the fields
            {
                name: "title",
                type: "string"
            }
        ),
        defineField({
            name: "slug",
            type: "slug",
            options: {
                source: "title",
                maxLength: 50
            },
            validation: (Rule) => Rule.required()
        }),
        defineField({
            name: "description",
            type: "text",
            description: "Starting from"
        }),
        defineField({
            name: "image",
            title: "category image",
            type: "image", // tells sanity that this field stores image asset
            options: {
                hotspot: true // with this to true only important part of image can be taken and cropping is allowed
            }
        })
    ],
    preview: {
        select: {
            title: "title",
            subtitle: "description",
            media : "image"
        }
    }
})