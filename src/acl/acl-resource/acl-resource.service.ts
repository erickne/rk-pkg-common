import { AclActionBaseEnum, AclResourceBaseEnum } from '../interfaces/acl.interface';
import { AclPermissionError } from '../helpers/acl-permission-error';
import debug from 'debug';

const log = debug('rk-node:acl-resource');

export type AclResourceActionType = AclActionBaseEnum | string;
type QueryType =
  | ((
      authUser: { id: number } & Record<string, any>,
      aclResourceService: AclResourceService<any, any>,
    ) => Promise<Record<string, any>>)
  | Record<string, any>;

export interface AclResourceRuleInterface<Roles, Resources> {
  resource: Resources | AclResourceBaseEnum;
  roleCode: Roles;
  action: AclResourceActionType;
  query?: QueryType;
}

export interface AclResourceQueryMapInterface<Roles, Resources>
  extends AclResourceRuleInterface<Roles, Resources> {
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
    this.rules = [];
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
      log(`Checking permission for ${resource} ${action} - granted as MANAGER`);
      return true;
    }

    const can = !!this.rules?.find((rule) => rule.resource === resource && rule.action === action);

    log(`Checking permission for ${resource} ${action} - ${can ? 'granted' : 'denied'}`);
    return can;
  }
  canOrThrow(resource: Resources, action: AclResourceActionType): never | void {
    if (!this.can(resource, action)) {
      throw new AclPermissionError(resource as string, action);
    }
  }

  async getResourceQuery(
    resource: Resources,
    action: AclResourceActionType,
  ): Promise<Record<string, any>> {
    const query = this.rules?.find(
      (rule) =>
        rule.resource === resource &&
        (rule.action === action || rule.action === AclActionBaseEnum.MANAGE),
    )?.query;

    log(`getResourceQuery for ${resource} ${action}: ${query}`);

    if (typeof query === 'function') {
      return await query(this.authUser, this);
    }
    return query;
  }
}
