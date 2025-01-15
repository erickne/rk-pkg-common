import { AclResourceService } from './acl-resource.service';
import { AclActionBaseEnum, AclResourceBaseEnum } from '../interfaces/acl.interface';

describe('AclResourceService', () => {
  describe('AclResourceService.isFullManager', () => {
    it('should return true when there is a rule with AclResourceBase.ALL and AclActionBase.MANAGE', () => {
      const aclService = new AclResourceService();

      // Add a rule that makes the user a full manager
      aclService.add('ROLE_ADMIN', AclResourceBaseEnum.ALL, AclActionBaseEnum.MANAGE);

      expect(aclService.isFullManager()).toBe(true);
    });

    it('should return false when there is no rule with AclResourceBase.ALL and AclActionBase.MANAGE', () => {
      const aclService = new AclResourceService();

      // Add a rule but not the one that makes the user a full manager
      aclService.add('ROLE_USER', 'SOME_RESOURCE', AclActionBaseEnum.READ);

      expect(aclService.isFullManager()).toBe(false);
    });

    it('should return false when the rules array is empty', () => {
      const aclService = new AclResourceService();

      // No rules added
      expect(aclService.isFullManager()).toBe(false);
    });
  });

  describe('AclResourceService.isManager', () => {
    it('should return true when there is a rule with the given resource and AclActionBase.MANAGE', () => {
      const aclService = new AclResourceService();

      // Add a rule that gives management rights for a specific resource
      const resource = 'SOME_RESOURCE';
      aclService.add('ROLE_MANAGER', resource, AclActionBaseEnum.MANAGE);

      expect(aclService.isManager(resource)).toBe(true);
    });

    it('should return false when there is no rule with the given resource and AclActionBase.MANAGE', () => {
      const aclService = new AclResourceService();

      // Add a rule but with a different action or resource
      aclService.add('ROLE_USER', 'OTHER_RESOURCE', AclActionBaseEnum.READ);

      expect(aclService.isManager('SOME_RESOURCE')).toBe(false);
    });

    it('should return false when the rules array is empty', () => {
      const aclService = new AclResourceService();

      // No rules added
      expect(aclService.isManager('SOME_RESOURCE')).toBe(false);
    });
  });
  describe('AclResourceService.getResourceQuery', () => {
    it('should return the query when there is a matching rule for the given resource and action', () => {
      const aclService = new AclResourceService();

      const resource = 'SOME_RESOURCE';
      const action = 'CUSTOM_ACTION';
      const query = { field: 'value' };

      // Add a rule with a specific query
      aclService.add('ROLE_USER', resource, action, query);

      expect(aclService.getResourceQuery(resource, action)).toEqual(query);
    });

    it('should return the query for AclActionBase.MANAGE if no exact match for the action is found', () => {
      const aclService = new AclResourceService();

      const resource = 'SOME_RESOURCE';
      const manageQuery = { manageField: 'value' };

      // Add a rule for AclActionBase.MANAGE
      aclService.add('ROLE_MANAGER', resource, AclActionBaseEnum.MANAGE, manageQuery);

      // Query for a different action, but it should fall back to MANAGE
      expect(aclService.getResourceQuery(resource, 'CUSTOM_ACTION')).toEqual(manageQuery);
    });

    it('should return undefined when there is no matching rule for the resource and action', () => {
      const aclService = new AclResourceService();

      const resource = 'SOME_RESOURCE';

      // No rules added for the resource
      expect(aclService.getResourceQuery(resource, 'CUSTOM_ACTION')).toBeUndefined();
    });

    it('should return undefined when the rules array is empty', () => {
      const aclService = new AclResourceService();

      // No rules added
      expect(aclService.getResourceQuery('SOME_RESOURCE', 'CUSTOM_ACTION')).toBeUndefined();
    });
  });
  describe('AclResourceService.can', () => {
    it('should return true when the user is a full manager', () => {
      const aclService = new AclResourceService();

      // Simulate that the user is a full manager
      aclService.add('ROLE_ADMIN', AclResourceBaseEnum.ALL, AclActionBaseEnum.MANAGE);

      const result = aclService.can('ANY_RESOURCE', 'ANY_ACTION');
      expect(result).toBe(true);
    });

    it('should return true when the user is a manager of the given resource', () => {
      const aclService = new AclResourceService();

      const resource = 'SOME_RESOURCE';
      aclService.add('ROLE_MANAGER', resource, AclActionBaseEnum.MANAGE);

      const result = aclService.can(resource, 'ANY_ACTION');
      expect(result).toBe(true);
    });

    it('should return true when there is a matching rule for the given resource and action', () => {
      const aclService = new AclResourceService();

      const resource = 'SOME_RESOURCE';
      const action = 'CUSTOM_ACTION';
      aclService.add('ROLE_USER', resource, action);

      const result = aclService.can(resource, action);
      expect(result).toBe(true);
    });

    it('should return false when the user is not a full manager, not a manager of the resource, and there is no matching rule for the resource and action', () => {
      const aclService = new AclResourceService();

      const result = aclService.can('SOME_RESOURCE', 'CUSTOM_ACTION');
      expect(result).toBe(false);
    });

    it('should return true when the rules array has a matching rule for the resource and action', () => {
      const aclService = new AclResourceService();

      const resource = 'SOME_RESOURCE';
      const action = 'CUSTOM_ACTION';
      aclService.add('ROLE_USER', resource, action);

      const result = aclService.can(resource, action);
      expect(result).toBe(true);
    });

    it('should return false when the rules array is empty', () => {
      const aclService = new AclResourceService();

      const result = aclService.can('SOME_RESOURCE', 'CUSTOM_ACTION');
      expect(result).toBe(false);
    });
  });
  describe('AclResourceService.add', () => {
    it('should add a rule with the given role, resource, and action to the rules array', () => {
      const aclService = new AclResourceService();

      const roleCode = 'ROLE_USER';
      const resource = 'SOME_RESOURCE';
      const action = 'CUSTOM_ACTION';

      aclService.add(roleCode, resource, action);

      expect(aclService.rules).toHaveLength(1);
      expect(aclService.rules[0]).toEqual({ roleCode, resource, action, query: undefined });
    });

    it('should not add a duplicate rule with the same role, resource, and action', () => {
      const aclService = new AclResourceService();

      const role = 'ROLE_USER';
      const resource = 'SOME_RESOURCE';
      const action = 'CUSTOM_ACTION';

      // Add the same rule twice
      aclService.add(role, resource, action);
      aclService.add(role, resource, action); // Should be ignored

      // Ensure only one rule is added
      expect(aclService.rules).toHaveLength(1);
    });

    it('should add different rules with different roles, resources, or actions', () => {
      const aclService = new AclResourceService();

      // Add different rules
      aclService.add('ROLE_USER', 'SOME_RESOURCE', 'CUSTOM_ACTION');
      aclService.add('ROLE_ADMIN', 'SOME_RESOURCE', 'CUSTOM_ACTION'); // Different role
      aclService.add('ROLE_USER', 'OTHER_RESOURCE', 'CUSTOM_ACTION'); // Different resource
      aclService.add('ROLE_USER', 'SOME_RESOURCE', 'ANOTHER_ACTION'); // Different action

      expect(aclService.rules).toHaveLength(4);
    });

    it('should allow adding rules with different queries for the same role, resource, and action', () => {
      const aclService = new AclResourceService();

      const role = 'ROLE_USER';
      const resource = 'SOME_RESOURCE';
      const action = 'CUSTOM_ACTION';
      const query1 = { field1: 'value1' };
      const query2 = { field2: 'value2' };

      // Add the same rule with different queries
      aclService.add(role, resource, action, query1);
      aclService.add(role, resource, action, query2); // Same role, resource, and action, but different query

      // Ensure only one rule is added, since the rule is considered the same (query does not affect duplication check)
      expect(aclService.rules).toHaveLength(1);
    });
  });

  describe('AclResourceService.parse', () => {
    it('should parse and add rules from the input array', () => {
      const aclService = new AclResourceService();

      const rules = [
        {
          roleCode: 'ROLE_ADMIN',
          resource: 'RESOURCE_1',
          action: 'ACTION_1',
        },
        {
          roleCode: 'ROLE_USER',
          resource: 'RESOURCE_2',
          action: 'ACTION_2',
        },
      ];

      aclService.parse(rules);

      expect(aclService.rules).toHaveLength(2);
      expect(aclService.rules[0]).toEqual({
        roleCode: 'ROLE_ADMIN',
        resource: 'RESOURCE_1',
        action: 'ACTION_1',
        query: undefined,
      });
      expect(aclService.rules[1]).toEqual({
        roleCode: 'ROLE_USER',
        resource: 'RESOURCE_2',
        action: 'ACTION_2',
        query: undefined,
      });
    });

    it('should not add any rules if the input array is empty', () => {
      const aclService = new AclResourceService();

      aclService.parse([]); // Parse an empty array

      expect(aclService.rules).toHaveLength(0); // No rules should be added
    });

    it('should add rules with queries if queryMap is provided and matches the rule', () => {
      const queryMap = [
        {
          roleCode: 'ROLE_ADMIN',
          resource: 'RESOURCE_1',
          action: 'ACTION_1',
          query: { filter: 'adminFilter' },
        },
      ];

      const aclService = new AclResourceService();
      aclService.setQueryMap(queryMap);

      const rules = [
        {
          roleCode: 'ROLE_ADMIN',
          resource: 'RESOURCE_1',
          action: 'ACTION_1',
        },
      ];

      aclService.parse(rules);

      expect(aclService.rules).toHaveLength(1);
      expect(aclService.rules[0]).toEqual({
        roleCode: 'ROLE_ADMIN',
        resource: 'RESOURCE_1',
        action: 'ACTION_1',
        query: { filter: 'adminFilter' },
      });
    });

    it('should not add duplicate rules when parsing', () => {
      const aclService = new AclResourceService();

      const rules = [
        {
          roleCode: 'ROLE_ADMIN',
          resource: 'RESOURCE_1',
          action: 'ACTION_1',
        },
        {
          roleCode: 'ROLE_ADMIN',
          resource: 'RESOURCE_1',
          action: 'ACTION_1',
        },
      ];

      aclService.parse(rules); // Parse two identical rules

      expect(aclService.rules).toHaveLength(1); // Only one rule should be added
    });
  });
});
