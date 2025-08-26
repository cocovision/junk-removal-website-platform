export const business = {
  name: 'business',
  title: 'Business',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Business Name',
      type: 'string',
      validation: (Rule: any) => Rule.required()
    },
    {
      name: 'slug',
      title: 'Website URL Slug',
      type: 'slug',
      options: {
        source: 'name',
        maxLength: 96,
      },
      validation: (Rule: any) => Rule.required()
    },
    {
      name: 'description',
      title: 'Business Description',
      type: 'text',
      rows: 3
    },
    {
      name: 'contact',
      title: 'Contact Information',
      type: 'object',
      fields: [
        {
          name: 'phone',
          title: 'Phone Number',
          type: 'string',
          validation: (Rule: any) => Rule.required()
        },
        {
          name: 'email',
          title: 'Email',
          type: 'email',
          validation: (Rule: any) => Rule.required()
        },
        {
          name: 'address',
          title: 'Street Address',
          type: 'string',
          validation: (Rule: any) => Rule.required()
        },
        {
          name: 'city',
          title: 'City',
          type: 'string',
          validation: (Rule: any) => Rule.required()
        },
        {
          name: 'state',
          title: 'State',
          type: 'string',
          validation: (Rule: any) => Rule.required()
        },
        {
          name: 'zipCode',
          title: 'ZIP Code',
          type: 'string',
          validation: (Rule: any) => Rule.required()
        },
        {
          name: 'website',
          title: 'Website URL',
          type: 'url'
        }
      ]
    },
    {
      name: 'branding',
      title: 'Branding & Design',
      type: 'object',
      fields: [
        {
          name: 'primaryColor',
          title: 'Primary Color',
          type: 'string',
          initialValue: '#059669',
          description: 'Main brand color (hex code)'
        },
        {
          name: 'secondaryColor',
          title: 'Secondary Color',
          type: 'string',
          initialValue: '#065f46',
          description: 'Secondary brand color (hex code)'
        },
        {
          name: 'logo',
          title: 'Logo',
          type: 'image',
          options: {
            hotspot: true,
          }
        },
        {
          name: 'heroImage',
          title: 'Hero Background Image',
          type: 'image',
          options: {
            hotspot: true,
          }
        }
      ]
    },
    {
      name: 'hours',
      title: 'Business Hours',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'dayOfWeek',
              title: 'Day',
              type: 'string',
              options: {
                list: [
                  { title: 'Sunday', value: '0' },
                  { title: 'Monday', value: '1' },
                  { title: 'Tuesday', value: '2' },
                  { title: 'Wednesday', value: '3' },
                  { title: 'Thursday', value: '4' },
                  { title: 'Friday', value: '5' },
                  { title: 'Saturday', value: '6' }
                ]
              }
            },
            {
              name: 'openTime',
              title: 'Open Time',
              type: 'string',
              description: 'Format: 09:00'
            },
            {
              name: 'closeTime',
              title: 'Close Time',
              type: 'string',
              description: 'Format: 17:00'
            },
            {
              name: 'isClosed',
              title: 'Closed',
              type: 'boolean',
              initialValue: false
            }
          ]
        }
      ]
    },
    {
      name: 'services',
      title: 'Services',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'service' }] }]
    },
    {
      name: 'reviews',
      title: 'Reviews',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'review' }] }]
    },
    {
      name: 'isActive',
      title: 'Website Active',
      type: 'boolean',
      initialValue: true
    }
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'contact.city'
    }
  }
}