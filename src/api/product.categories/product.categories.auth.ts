import { AuthOptions, DefaultAuthOptions, ResourceOwnership, ActionScope, RequestType } from '../../domain.types/auth.types';

///////////////////////////////////////////////////////////////////////////////////////

export class ProductCategoriesAuth {
    static readonly _baseContext = `ProductCategories`;
    
    static readonly create: AuthOptions = {
        ...DefaultAuthOptions,
        Context: `${this._baseContext}.Create`,
        Ownership: ResourceOwnership.Owner,
        ActionScope: ActionScope.Tenant,
        RequestType: RequestType.CreateOne,
    };

    static readonly getById: AuthOptions = {
        ...DefaultAuthOptions,
        Context: `${this._baseContext}.GetById`,
        Ownership: ResourceOwnership.Owner,
        ActionScope: ActionScope.Tenant,
        RequestType: RequestType.GetOne,
    };

    static readonly update: AuthOptions = {
        ...DefaultAuthOptions,
        Context: `${this._baseContext}.Update`,
        Ownership: ResourceOwnership.Owner,
        ActionScope: ActionScope.Tenant,
        RequestType: RequestType.UpdateOne,
    };

    static readonly delete: AuthOptions = {
        ...DefaultAuthOptions,
        Context: `${this._baseContext}.Delete`,
        Ownership: ResourceOwnership.Owner,
        ActionScope: ActionScope.Tenant,
        RequestType: RequestType.DeleteOne,
    };

    static readonly search: AuthOptions = {
        ...DefaultAuthOptions,
        Context: `${this._baseContext}.Search`,
        Ownership: ResourceOwnership.Owner,
        ActionScope: ActionScope.Tenant,
        RequestType: RequestType.Search,
    };
}
