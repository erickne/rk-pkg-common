import { AclActionBaseEnum, AclResourceBaseEnum } from '../interfaces/acl.interface';
import { AclPermissionError } from '../helpers/acl-permission-error';

export type AclResourceActionType = AclActionBaseEnum | string;
type QueryType = ((authUser: {id:number } & Record<string, any>) => Promise<Record<string,any>>) | Record<string, any>;

export interface AclResourceRuleInterface<Roles, Subjects> {
  resource: Subjects | AclResourceBaseEnum;
  roleCode: Roles;
  action: AclResourceActionType;
  query?: QueryType;
}
export interface AclResourceQueryMapInterface<Roles, Subjects>
  extends AclResourceRuleInterface<Roles, Subjects> {
  query: QueryType;
}

export class AclResourceService<Roles, Resources> {
  rules: AclResourceRuleInterface<Roles, Resources>[] = [];
  queryMap?: AclResourceQueryMapInterface<Roles, Resources>[] = [];
  authUser?: { id: number } & Record<string, any>;

  constructor() {}

  static factory() {
    return new AclResourceService();
  }

  add(roleCode: Roles, resource: Resources, action: AclResourceActionType, query?: QueryType) {
    // Check if the rule already exists
    const existingRule = this.rules.find(
      (rule) => rule.roleCode === roleCode && rule.resource === resource && rule.action === action,
    );

    // Only add the rule if it doesn't already exist
    if (!existingRule) {
      this.rules.push({
        roleCode,
        resource,
        action,
        query,
      });
    }

    return this;
  }

  setQueryMap(queryMap: AclResourceQueryMapInterface<Roles, Resources>[]) {
    this.queryMap = queryMap;
  }
  setAuthUser(authUser: { id: number } & Record<string, any>) {
    this.authUser = authUser;
  }

  parse(rules?: AclResourceRuleInterface<Roles, Resources>[]) {
    for (const rule of rules) {
      const { roleCode, resource, action } = rule;
      const query = this.queryMap?.find(
        (value) =>
          value.resource === resource && value.roleCode === roleCode && value.action === action,
      )?.query;

      this.add(roleCode, resource as Resources, action, query);
    }
  }

  parseFromDB(rules?: AclResourceRuleInterface<Roles, Resources>[]) {
    for (const rule of rules) {
      const { roleCode, resource, action } = rule;
      const query = this.queryMap?.find(
        (value) =>
          value.resource === resource && value.roleCode === roleCode && value.action === action,
      )?.query;

      this.add(roleCode, resource as Resources, action, query);
    }
  }

  isFullManager(): boolean {
    return !!this.rules?.find(
      (rule) =>
        rule.resource === AclResourceBaseEnum.ALL && rule.action === AclActionBaseEnum.MANAGE,
    );
  }

  isManager(resource: Resources): boolean {
    return !!this.rules?.find(
      (rule) => rule.resource === resource && rule.action === AclActionBaseEnum.MANAGE,
    );
  }

  can(resource: Resources, action: AclResourceActionType): boolean {
    if (this.isFullManager() || this.isManager(resource)) {
      return true;
    }

    return !!this.rules?.find((rule) => rule.resource === resource && rule.action === action);
  }
  canOrThrow(resource: Resources, action: AclResourceActionType): never | void {
    if (!this.can(resource, action)) {
      throw new AclPermissionError(resource as string, action);
    }
  }

  async getResourceQuery(resource: Resources, action: AclResourceActionType): Promise<any> {
    const authUser = {id: 99}
    const query = this.rules?.find(
      (rule) =>
        rule.resource === resource &&
        (rule.action === action || rule.action === AclActionBaseEnum.MANAGE),
    )?.query;
    if(typeof query === 'function'){
      return await query(authUser);
    }
    return query;
  }
}
