export const service = {
  name: 'service',
  title: 'Service',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Service Name',
      type: 'string',
      validation: (Rule: any) => Rule.required()
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3
    },
    {
      name: 'pricing',
      title: 'Pricing',
      type: 'object',
      fields: [
        {
          name: 'basePrice',
          title: 'Base Price ($)',
          type: 'number',
          description: 'Leave empty for "Contact for pricing"'
        },
        {
          name: 'priceType',
          title: 'Price Type',
          type: 'string',
          options: {
            list: [
              { title: 'Starting at', value: 'STARTING_AT' },
              { title: 'Fixed Price', value: 'FIXED' },
              { title: 'Per Item', value: 'PER_ITEM' },
              { title: 'Custom Quote', value: 'CUSTOM' }
            ]
          },
          initialValue: 'STARTING_AT'
        },
        {
          name: 'unit',
          title: 'Unit',
          type: 'string',
          description: 'e.g., "cubic yard", "room", "item"'
        }
      ]
    },
    {
      name: 'icon',
      title: 'Icon Name',
      type: 'string',
      description: 'Lucide icon name (e.g., Truck, Home, Trash2)'
    },
    {
      name: 'image',
      title: 'Service Image',
      type: 'image',
      options: {
        hotspot: true,
      }
    },
    {
      name: 'isActive',
      title: 'Active',
      type: 'boolean',
      initialValue: true
    },
    {
      name: 'sortOrder',
      title: 'Sort Order',
      type: 'number',
      initialValue: 0,
      description: 'Lower numbers appear first'
    }
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'pricing.basePrice',
      media: 'image'
    },
    prepare({ title, subtitle }: any) {
      return {
        title,
        subtitle: subtitle ? `$${subtitle}` : 'Contact for pricing'
      }
    }
  }
}