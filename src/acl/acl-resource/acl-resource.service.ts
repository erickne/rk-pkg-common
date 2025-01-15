import { AclActionBaseEnum, AclResourceBaseEnum } from '../interfaces/acl.interface';
import { AclPermissionError } from '../helpers/acl-permission-error';

export type AclResourceActionType = AclActionBaseEnum | string;

export interface AclResourceRuleInterface<Roles, Subjects> {
  resource: Subjects | AclResourceBaseEnum;
  roleCode: Roles;
  action: AclResourceActionType;
  query?: any;
}

export interface AclResourceQueryMapInterface<Roles, Subjects>
  extends AclResourceRuleInterface<Roles, Subjects> {
  query: any;
}

export class AclResourceService<Roles, Resources> {
  rules: AclResourceRuleInterface<Roles, Resources>[] = [];
  queryMap?: AclResourceQueryMapInterface<Roles, Resources>[] = [];

  constructor() {}

  static factory() {
    return new AclResourceService();
  }

  add(roleCode: Roles, resource: Resources, action: AclResourceActionType, query?: any) {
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

  getResourceQuery(resource: Resources, action: AclResourceActionType): any {
    return this.rules?.find(
      (rule) =>
        rule.resource === resource &&
        (rule.action === action || rule.action === AclActionBaseEnum.MANAGE),
    )?.query;
  }
}
