---
title: "Private Endpoint"
date: "2026-11-09T13:50:00+01:00"
author: "Fco. Javier Cousiño"
categories:
  - "azure"
tags:
  - "Azure"
  - "Networking"
  - "Seguridad"
  - "Private Link"
description: "Azure Private Endpoint es una interfaz de red que proporciona conectividad privada y segura a servicios de Azure. Permite acceder a servicios como Storage, SQL Database, Cosmos DB y más desde una VNet sin exponerlos a internet público, mejorando la seguridad y cumplimiento normativo."
---
Azure **[Private Endpoint](../../otro/conceptos-tecnicos.md#private-endpoint)** is a network interface that provides private and secure connectivity to Azure services (Storage, [SQL](../../otro/conceptos-tecnicos.md#sql-lenguaje-de-consulta-estructurado), [Database](../../otro/conceptos-tecnicos.md#database-base-de-datos), Cosmos DB, etc.). It allows access to these services from a virtual network without exposing them to the public internet.

## What is Private Endpoint?

[Private Endpoint](../../otro/conceptos-tecnicos.md#private-endpoint) is a feature of Azure that implements the **Azure Private Link** service. It creates a private and dedicated connection between your applications and Azure services within your [virtual network (VNet)](../../otro/conceptos-tecnicos.md#vnet-red-virtual-de-azure).

### Key Features:

- **Private connectivity**: Access to Azure services without going through the public internet
- **Enhanced security**: Reduces attack surface by eliminating public exposure
- **Regulatory compliance**: Helps meet data residency and regulatory requirements
- **Better performance**: Direct connection within the Microsoft network
- **Granular access control**: Use [Network Security Groups (NSG)](../../otro/conceptos-tecnicos.md#nsg-grupo-de-seguridad-de-red) and [firewalls](../../otro/conceptos-tecnicos.md#firewall)
- **Integration with [DNS](../../otro/conceptos-tecnicos.md#dns-sistema-de-nombres-de-dominio) private**: Name resolution within the [VNet](../../otro/conceptos-tecnicos.md#vnet-red-virtual-de-azure)

## Azure Services that Support Private Endpoint

The following Azure services can be accessed through [Private Endpoint](../../otro/conceptos-tecnicos.md#private-endpoint):

| Service | Description |
|---------|-------------|
| **Azure Storage** | [Blob Storage](../../otro/conceptos-tecnicos.md#blob-storage), File Share, Table Storage, Queue Storage |
| **Azure [SQL](../../otro/conceptos-tecnicos.md#sql-lenguaje-de-consulta-estructurado) [Database](../../otro/conceptos-tecnicos.md#database-base-de-datos)** | Fully managed relational database |
| **Azure Cosmos DB** | Globally distributed NoSQL database |
| **Azure Key Vault** | Secret and certificate management |
| **Azure [App Service](../../otro/conceptos-tecnicos.md#app-service)** | Web and API application hosting |
| **Azure [Container Registry](../../otro/conceptos-tecnicos.md#container-registry)** | Container image registry |
| **Azure Event Hubs** | Event ingestion at scale |
| **Azure Service Bus** | Enterprise messaging |
| **Azure [Database](../../otro/conceptos-tecnicos.md#database-base-de-datos) for PostgreSQL/MySQL** | Open source databases |
| **Azure Backup** | Backup solution |

## Private Endpoint Architecture

```
┌─────────────────────────────────────────────────────┐
│                   Azure (Cloud)                      │
│                                                     │
│  ┌──────────────────────────────────────────────┐  │
│  │          Red Virtual (VNet)                  │  │
│  │                                              │  │
│  │  ┌──────────────┐    ┌──────────────────┐  │  │
│  │  │  Máquina     │    │  Private         │  │  │
│  │  │  Virtual     │────│  Endpoint        │  │  │
│  │  │  (Cliente)   │    │  (Interfaz NIC)  │  │  │
│  │  └──────────────┘    └────────┬─────────┘  │  │
│  │                               │            │  │
│  │                         [IP Privada]       │  │
│  └───────────────────────────────┼────────────┘  │
│                                  │               │
│  ┌───────────────────────────────┼────────────┐  │
│  │  Servicio Azure                │            │  │
│  │  (Storage, SQL DB, etc)        │            │  │
│  │  ◄──────────────────────────────            │  │
│  └────────────────────────────────────────────┘  │
│                                                     │
└─────────────────────────────────────────────────────┘

        NO pasa por Internet Público
```

## Benefits of Using Private Endpoint

### 🔒 Security
- Eliminates exposure of services to the internet
- Azure Firewall and NSG provide granular control
- Meets strict security requirements

### 📊 Performance
- Direct connection within the Microsoft network
- Lower latency and more stable than [VPN](../../otro/conceptos-tecnicos.md#vpn-red-privada-virtual) connections
- Dedicated bandwidth

### 📋 Regulatory Compliance
- Guaranteed data residency
- Complies with HIPAA, GDPR, SOC 2, ISO 27001
- Improved auditability

### 🎯 Control
- Centralized access management
- Service-specific [firewall](../../otro/conceptos-tecnicos.md#firewall) policies
- Integrated [DNS](../../otro/conceptos-tecnicos.md#dns-sistema-de-nombres-de-dominio) private

## Comparison: Private Endpoint vs Service Endpoint vs VPN

| Feature | [Private Endpoint](../../otro/conceptos-tecnicos.md#private-endpoint) | [Service Endpoint](../../otro/conceptos-tecnicos.md#service-endpoint) | [VPN](../../otro/conceptos-tecnicos.md#vpn-red-privada-virtual) |
|--------|------------------------------------|------------------------------------|------------------------|
| Connectivity | Private dedicated | Optimized route | Encrypted over internet |
| Exposed to internet | No | Yes | Depends |
| Complexity | Medium | Low | High |
| Cost | Moderate | Low | Low-Moderate |
| Performance | Excellent | Good | Good |
| Use Cases | Critical security | General | Remote access |

## Creating a Private Endpoint

### Prerequisites:

- An existing [Virtual Network (VNet)](../../otro/conceptos-tecnicos.md#vnet-red-virtual-de-azure)
- Admin access to the subscription
- The Azure service (Storage, [SQL](../../otro/conceptos-tecnicos.md#sql-lenguaje-de-consulta-estructurado), etc.) already created

### Basic Steps (Azure Portal):

1. **Navigate to the service** (e.g., Storage Account)
2. **Networking** → **[Private endpoint](../../otro/conceptos-tecnicos.md#private-endpoint) connections**
3. **Create [Private Endpoint](../../otro/conceptos-tecnicos.md#private-endpoint)**
4. Configure:
   - Endpoint name
   - Target [Subnet](../../otro/conceptos-tecnicos.md#subred)
   - Integration with [DNS](../../otro/conceptos-tecnicos.md#dns-sistema-de-nombres-de-dominio) private
5. **Review and create**

### Example with PowerShell:

```powershell
# Crear Private Endpoint para Storage Account
$vnet = Get-AzVirtualNetwork -Name "miVNet" -ResourceGroupName "miRG"
$subnet = $vnet.Subnets[0]

$storage = Get-AzStorageAccount -Name "miStorage" -ResourceGroupName "miRG"

New-AzPrivateEndpoint `
  -Name "miStoragePE" `
  -ResourceGroupName "miRG" `
  -VirtualNetwork $vnet `
  -Subnet $subnet `
  -PrivateLinkServiceConnection (New-AzPrivateLinkServiceConnection `
    -Name "miStorageConnection" `
    -PrivateLinkServiceId $storage.Id `
    -GroupId "blob")
```

### Example with Azure CLI:

```bash
# Crear Private Endpoint para SQL Database
az network private-endpoint create \
  --name miSqlPE \
  --resource-group miRG \
  --vnet-name miVNet \
  --subnet miSubnet \
  --private-connection-resource-id /subscriptions/{subscriptionId}/resourceGroups/miRG/providers/Microsoft.Sql/servers/miSqlServer \
  --group-ids sqlServer \
  --connection-name miSqlConnection
```

## Private DNS with Private Endpoint

One of the key benefits is the automatic integration with **[DNS](../../otro/conceptos-tecnicos.md#dns-sistema-de-nombres-de-dominio) private**:

- The service automatically resolves to the private IP of the [Private Endpoint](../../otro/conceptos-tecnicos.md#private-endpoint)
- Works transparently without application changes
- Applications use the same domain name as in the public internet

### Private DNS Configuration:

```
Zona DNS privada: database.postgres.database.azure.com
Registro A: miDB.database.postgres.database.azure.com → 10.0.1.5 (IP privada)
```

Applications in the [VNet](../../otro/conceptos-tecnicos.md#vnet-red-virtual-de-azure) automatically connect through the [Private Endpoint](../../otro/conceptos-tecnicos.md#private-endpoint) without changes to the [connection string](../../otro/conceptos-tecnicos.md#uri-identificador-de-recurso-uniforme).

## Monitoring and Troubleshooting

### Check the status of the Private Endpoint:

```powershell
# Ver Private Endpoints en una VNet
Get-AzPrivateEndpoint -ResourceGroupName "miRG"

# Ver estado de conexión
Get-AzPrivateEndpointConnection -ResourceGroupName "miRG"
```

### Common Issues:

| Problem | Cause | Solution |
|--------|-------|----------|
| Cannot connect | [NSG](../../otro/conceptos-tecnicos.md#nsg-grupo-de-seguridad-de-red) blocking | Review [NSG](../../otro/conceptos-tecnicos.md#nsg-grupo-de-seguridad-de-red) rules |
| [DNS](../../otro/conceptos-tecnicos.md#dns-sistema-de-nombres-de-dominio) not resolving | [DNS](../../otro/conceptos-tecnicos.md#dns-sistema-de-nombres-de-dominio) private not configured | Enable private [DNS](../../otro/conceptos-tecnicos.md#dns-sistema-de-nombres-de-dominio) integration |
| High latency | Poor placement of PE | Use the same region as the service |
| Connection rejected | [Firewall](../../otro/conceptos-tecnicos.md#firewall) of the service | Allow [VNet](../../otro/conceptos-tecnicos.md#vnet-red-virtual-de-azure) traffic |

## Best Practices

### ✅ Do:

1. **Isolate critical services** with Private Endpoints
2. **Use [DNS](../../otro/conceptos-tecnicos.md#dns-sistema-de-nombres-de-dominio) private** to simplify configuration
3. **Implement restrictive [NSGs](../../otro/conceptos-tecnicos.md#nsg-grupo-de-seguridad-de-red)** over permissive
4. **Monitor access** with Azure Monitor
5. **Document mapping** of Private Endpoints to services
6. **Regularly review** [firewall](../../otro/conceptos-tecnicos.md#firewall) policies

### ❌ Don't:

1. Expose services to the internet if not necessary
2. Forget to enable private [DNS](../../otro/conceptos-tecnicos.md#dns-sistema-de-nombres-de-dominio) integration
3. Use overly broad [NSG](../../otro/conceptos-tecnicos.md#nsg-grupo-de-seguridad-de-red) rules
4. Mix public and private access without justification

## Real Use Cases

### Case 1: Sensitive Data
```
Aplicación interna → Private Endpoint → SQL Database (sin acceso internet)
```

### Case 2: Regulatory Compliance
```
Industria sanitaria → Private Endpoint → Storage (HIPAA compliant)
```

### Case 3: Multi-tier Architecture
```
Frontend (público) → Private Endpoint → Backend APIs
Backend APIs → Private Endpoint → Base de datos
```

## Costs

Azure [Private Endpoint](../../otro/conceptos-tecnicos.md#private-endpoint) has associated costs:

- **Active [Private Endpoint](../../otro/conceptos-tecnicos.md#private-endpoint) hours**: ~$0.01 USD/hour
- **Data processed**: Included in the normal service costs
- **Free tier**: Certain services include free endpoints

**Monthly estimate**: For 1 [Private Endpoint](../../otro/conceptos-tecnicos.md#private-endpoint) active 24/7 ≈ $7 USD/month

[Check](../../otro/conceptos-tecnicos.md#query-consulta) the [current prices on the Azure site](__I18N
</think>

## References

- [Official Azure Private Link documentation](https://learn.microsoft.com/es-es/azure/private-link/private-link-overview)
- [Create Private Endpoint in Azure Portal](https://learn.microsoft.com/es-es/azure/private-link/create-private-endpoint-portal)
- [Azure Private Link + Private DNS](https://learn.microsoft.com/es-es/azure/private-link/private-endpoint-overview)
- [Azure Security Best Practices](https://learn.microsoft.com/es-es/azure/security/fundamentals/best-practices-and-patterns)
- [Azure Well-Architected Framework - Security](https://learn.microsoft.com/es-es/azure/architecture/framework/security/)