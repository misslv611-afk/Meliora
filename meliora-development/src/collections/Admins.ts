import type { Access, CollectionConfig } from 'payload'
import { auditHooks } from './Meliora'

const isPayloadAdmin: Access = ({ req }) => req.user?.collection === 'admins'

export const Admins: CollectionConfig = {
  slug: 'admins',
  access: {
    create: () => false,
    delete: isPayloadAdmin,
    read: isPayloadAdmin,
    update: isPayloadAdmin,
  },
  admin: {
    useAsTitle: 'email',
  },
  auth: true,
  hooks: auditHooks('admins'),
  fields: [
    // Email added by default
    // Add more fields as needed
  ],
  versions: false,
}
