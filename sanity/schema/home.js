import { defineField, defineType, defineArrayMember } from "sanity";

export default defineType({
  name: "home",
  title: "Home",
  type: "document",
  icon: "H",
  fields: [
    defineField({
      name: "image",
      title: "Image",
      type: "array",
      of: [
        defineArrayMember({
          name: "imageItem",
          title: "ImageItem",
          type: "image",
          options: {
            hotspot: true,
          },
          validation: (Rule) => Rule.required(),
        }),
      ],
    }),
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required().max(80),
    }),
    defineField({
      name: "desc",
      title: "Description",
      type: "text",
      validation: (Rule) => Rule.required().max(350),
    }),
    defineField({
      name: "heading",
      title: "heading",
      type: "text",
      validation: (Rule) => Rule.required().max(350),
    }),
    defineField({
      name: "heading_description",
      title: "Heading Description",
      type: "text",
      validation: (Rule) => Rule.required().max(500),
    }),
    defineField({
      name: "heading_footer",
      title: "Heading Footer",
      type: "text",
      validation: (Rule) => Rule.required().max(500),
    }),

    defineField({
      name: "blog",
      title: "Blog",
      type: "reference",
      to: [{ type: "Blogs" }],
    }),
  ],
});
