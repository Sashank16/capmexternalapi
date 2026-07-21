using {Northwind as external} from './external/Northwind';

service myservice {
    entity Products as projection on external.Products{
        key ProductID,
        ProductName
    };

    
}
