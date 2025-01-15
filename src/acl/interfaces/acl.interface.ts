export enum AclResourceBaseEnum {
  ALL = 'all',
}

export enum AclActionBaseEnum {
  CREATE = 'CREATE',
  READ = 'READ',
  UPDATE = 'UPDATE',
  DELETE = 'DELETE',
  MANAGE = 'MANAGE',
}

export enum AclPermissionModeEnum {
  RESOURCE = 'resource',
  ENDPOINT = 'endpoint',
}

export interface AclEntityDescriptionInterface {
  resource: string;
  mode: AclPermissionModeEnum;
  name: string;
  description?: string;
}
