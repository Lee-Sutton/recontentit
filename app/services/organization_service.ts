import Organization from '#models/organization'
import User from '#models/user'
import { OrganizationPayload } from '#validators/organization'

export class OrganizationService {
  async register(user: User, data: OrganizationPayload): Promise<Organization> {
    const org = await Organization.create(data)
    await user.related('organization').associate(org)
    return org
  }
}
