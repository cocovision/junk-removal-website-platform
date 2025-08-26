export const review = {
  name: 'review',
  title: 'Customer Review',
  type: 'document',
  fields: [
    {
      name: 'customerName',
      title: 'Customer Name',
      type: 'string',
      validation: (Rule: any) => Rule.required()
    },
    {
      name: 'rating',
      title: 'Rating',
      type: 'number',
      options: {
        list: [
          { title: '⭐ 1 Star', value: 1 },
          { title: '⭐⭐ 2 Stars', value: 2 },
          { title: '⭐⭐⭐ 3 Stars', value: 3 },
          { title: '⭐⭐⭐⭐ 4 Stars', value: 4 },
          { title: '⭐⭐⭐⭐⭐ 5 Stars', value: 5 }
        ]
      },
      validation: (Rule: any) => Rule.required().min(1).max(5)
    },
    {
      name: 'comment',
      title: 'Review Comment',
      type: 'text',
      rows: 4,
      validation: (Rule: any) => Rule.required()
    },
    {
      name: 'isVisible',
      title: 'Show on Website',
      type: 'boolean',
      initialValue: true
    },
    {
      name: 'dateCreated',
      title: 'Review Date',
      type: 'datetime',
      initialValue: () => new Date().toISOString()
    }
  ],
  preview: {
    select: {
      title: 'customerName',
      subtitle: 'rating',
      description: 'comment'
    },
    prepare({ title, subtitle, description }: any) {
      return {
        title,
        subtitle: `${'⭐'.repeat(subtitle)} ${subtitle}/5`,
        description: description?.slice(0, 80) + (description?.length > 80 ? '...' : '')
      }
    }
  }
}