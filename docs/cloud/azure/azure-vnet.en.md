# Azure Virtual Network (VNet)

## 📌 Summary

- **Difficulty**: Intermediate
- **Reading Time**: 12 minutes
- **Category**: Azure [Cloud](../../otro/conceptos-tecnicos.md#cloud-computacion-en-la-nube)
- **Last Updated**: 2024

## Introduction

**[Azure Virtual Network (VNet)](../../otro/conceptos-tecnicos.md#vnet-red-virtual-de-azure)** is the fundamental building block for your private network in Microsoft Azure. It is a networking service that allows you to connect Azure resources with each other, with on-premises users, and with the internet. A [VNet](../../otro/conceptos-tecnicos.md#vnet-red-virtual-de-azure) is analogous to a traditional network you would operate in your data center, but with the additional benefits of Azure's [scalability](../../otro/conceptos-tecnicos.md#escalabilidad), availability, and isolation.

A [VNet](../../otro/conceptos-tecnicos.md#vnet-red-virtual-de-azure) gives you full control over your IP address space, [DNS](../../otro/conceptos-tecnicos.md#dns-sistema-de-nombres-de-dominio) configuration, security policies, and [traffic routing](../../otro/conceptos-tecnicos.md#enrutamiento).

## Fundamental Concepts

### What is a VNet?

A [Virtual Network](../../otro/conceptos-tecnicos.md#vnet-red-virtual-de-azure) is an isolated network in Azure that acts as a security perimeter for your resources. Each [VNet](../../otro/conceptos-tecnicos.md#vnet-red-virtual-de-azure) has:

- A unique IP address space
- Isolated from other VNets by default
- Can be subdivided into subnets
- Can connect to other networks (on-premises or in the cloud)
- Provides security through Network Security Groups (NSGs)

### Main Components

#### 1. **Address Space**
It is the range of private IP addresses you define for your [VNet](../../otro/conceptos-tecnicos.md#vnet-red-virtual-de-azure). For example: `10.0.0.0/16` which provides 65,536 available IP addresses.

Key points:
- Must be a valid CIDR range
- Can be private addresses (RFC 1918):
  - `10.0.0.0/8` (10.0.0.0 - 10.255.255.255)
  - `172.16.0.0/12` (172.16.0.0 - 172.31.255.255)
  - `192.168.0.0/16` (192.168.0.0 - 192.168.255.255)

#### 2. **Subnets**
They are segments of the address space of a [VNet](../../otro/conceptos-tecnicos.md#vnet-red-virtual-de-azure). Each [subnet](../../otro/conceptos-tecnicos.md#subred) has its own CIDR range within the address space of the [VNet](../../otro/conceptos-tecnicos.md#vnet-red-virtual-de-azure).

Features:
- Required to deploy resources in a [VNet](../../otro/conceptos-tecnicos.md#vnet-red-virtual-de-azure)
- Each Azure resource must be deployed in a specific [subnet](../../otro/conceptos-tecnicos.md#subred)
- Can have different security configurations (NSGs)
- Can be used for resource segregation by function or environment

#### 3. **[Network Security Groups (NSGs)](../../otro/conceptos-tecnicos.md#nsg-grupo-de-seguridad-de-red)**
They are sets of [firewall](../../otro/conceptos-tecnicos.md#firewall) rules that control incoming and outgoing traffic.

Properties:
- Can be applied to subnets or network interfaces (NICs)
- Contain inbound and outbound rules
- Rules are evaluated by priority (0-65535)
- Allow or deny traffic based on protocols, ports, and IP addresses

#### 4. **Network Interfaces (NICs)**
They are the virtual connections of [virtual machines](../../otro/conceptos-tecnicos.md#virtual-machine-vm) to the network. Each NIC:
- Has a private IP address
- Optionally can have a public IP address
- Is associated with an [NSG](../../otro/conceptos-tecnicos.md#nsg-grupo-de-seguridad-de-red)
- Can have multiple IP addresses (secondary)

## VNet Architecture

### Typical Structure

```
┌─────────────────────────────────────────────────────────────┐
│                     Azure Virtual Network                    │
│                    (10.0.0.0/16)                             │
│                                                               │
│  ┌──────────────────────┐    ┌──────────────────────┐        │
│  │  Subred Frontend      │    │  Subred Backend      │        │
│  │  (10.0.1.0/24)       │    │  (10.0.2.0/24)       │        │
│  │                      │    │                      │        │
│  │ ┌──────────────────┐ │    │ ┌──────────────────┐ │        │
│  │ │  Web Servers     │ │    │ │  App Servers     │ │        │
│  │ │  VM1 VM2         │ │    │ │  VM3 VM4         │ │        │
│  │ └──────────────────┘ │    │ └──────────────────┘ │        │
│  │  NSG: Allow HTTP(80) │    │  NSG: Allow 3306    │        │
│  │                      │    │  (only from FE)     │        │
│  └──────────────────────┘    └──────────────────────┘        │
│                                                               │
│  ┌────────────────────────────────────────────────┐          │
│  │     Subred Database (10.0.3.0/24)              │          │
│  │  ┌────────────────────────────────────────┐   │          │
│  │  │  Database Server                        │   │          │
│  │  │  (Azure Database for MySQL)             │   │          │
│  │  └────────────────────────────────────────┘   │          │
│  │  NSG: Allow 3306 (only from Backend)         │          │
│  └────────────────────────────────────────────────┘          │
└─────────────────────────────────────────────────────────────┘
```

## Key Features

### 1. Network Isolation
- VNets are completely isolated by default
- Traffic between VNets must be explicitly allowed
- Logical segmentation of resources by department, project, or environment

### 2. Traffic Control
With [NSGs](../../otro/conceptos-tecnicos.md#nsg-grupo-de-seguridad-de-red), you can:
- Allow or deny specific traffic
- Filter by [protocol](../../otro/conceptos-tecnicos.md#protocolo) (TCP, UDP, ICMP)
- Filter by ports
- Filter by source and destination IP addresses
- Apply rules at the [subnet](../../otro/conceptos-tecnicos.md#subred) or NIC level

### 3. Hybrid Connectivity
Options to connect your [VNet](../../otro/conceptos-tecnicos.md#vnet-red-virtual-de-azure) with on-premises networks:

- **[VPN Gateway](../../otro/conceptos-tecnicos.md#vpn-red-privada-virtual)**: Secure connection over the internet
- **[ExpressRoute](../../otro/conceptos-tecnicos.md#expressroute)**: Dedicated connection with higher bandwidth and lower latency
- **[Site-to-Site VPN](../../otro/conceptos-tecnicos.md#vpn-red-privada-virtual)**: Multiple on-premises locations
- **[Point-to-Site VPN](../../otro/conceptos-tecnicos.md#vpn-red-privada-virtual)**: Individual remote users

### 4. [VNet Peering](../../otro/conceptos-tecnicos.md#peering-de-vnet)
Connects two VNets together:
- **[VNet Peering](../../otro/conceptos-tecnicos.md#peering-de-vnet)**: Between VNets in the same region (low latency, no additional cost)
- **Global [VNet](../../otro/conceptos-tecnicos.md#vnet-red-virtual-de-azure) Peering**: Between VNets in different regions

### 5. [Routing](../../otro/conceptos-tecnicos.md#enrutamiento) Customization
Define custom route tables to control traffic flow:
- Routes to virtual network applications (NVAs)
- Routes to [VPN](../../otro/conceptos-tecnicos.md#vpn-red-privada-virtual) gateways
- Routes to [ExpressRoute](../../otro/conceptos-tecnicos.md#expressroute)

### 6. [DNS](../../otro/conceptos-tecnicos.md#dns-sistema-de-nombres-de-dominio)
Each [VNet](../../otro/conceptos-tecnicos.md#vnet-red-virtual-de-azure) has:
- Integrated Azure [DNS](../../otro/conceptos-tecnicos.md#dns-sistema-de-nombres-de-dominio)
- Option to use custom [DNS](../../otro/conceptos-tecnicos.md#dns-sistema-de-nombres-de-dominio) servers
- Name resolution for resources within the [VNet](../../otro/conceptos-tecnicos.md#vnet-red-virtual-de-azure)

## Common Use Cases

### 1. Web Applications in Layers
```
VNet (10.0.0.0/16)
├── Frontend Subred (10.0.1.0/24) → Web Servers públicos
├── Backend Subred (10.0.2.0/24) → App Servers privados
└── Database Subred (10.0.3.0/24) → Databases privadas
```

### 2. Multi-Environment Environments
```
VNet Producción → Subredes por componente
VNet Staging → Copia del entorno de producción
VNet Desarrollo → Para experimentación
```

### 3. Hybrid Connectivity
```
Centro de Datos Local ←(VPN/ExpressRoute)→ VNet Azure
```

### 4. Disaster Recovery
```
VNet Región Primaria
        ↓ (Replicación)
VNet Región Secundaria
```

## Practical Example: Creating a Complete VNet

### Using Azure Portal

1. **Create the [VNet](../../otro/conceptos-tecnicos.md#vnet-red-virtual-de-azure)**
   - Resource → Virtual Network
   - Name: `vnet-produccion`
   - Address space: `10.0.0.0/16`
   - Subscription and resource group

2. **Create Subnets**
   - Frontend: `10.0.1.0/24`
   - [Backend](../../otro/conceptos-tecnicos.md#backend): `10.0.2.0/24`
   - [Database](../../otro/conceptos-tecnicos.md#database-base-de-datos): `10.0.3.0/24`

3. **Create [NSG](../../otro/conceptos-tecnicos.md#nsg-grupo-de-seguridad-de-red) for Frontend**
   - Allow [HTTP](../../otro/conceptos-tecnicos.md#http-protocolo-de-transferencia-de-hipertexto) (80): From Internet
   - Allow HTTPS (443): From Internet
   - Allow [SSH](../../otro/conceptos-tecnicos.md#ssh-secure-shell) (22): From your IP

4. **Create [NSG](../../otro/conceptos-tecnicos.md#nsg-grupo-de-seguridad-de-red) for [Backend](../../otro/conceptos-tecnicos.md#backend)**
   - Allow traffic from Frontend on port 8080
   - Deny from Internet

5. **Create [NSG](../../otro/conceptos-tecnicos.md#nsg-grupo-de-seguridad-de-red) for [Database](../../otro/conceptos-tecnicos.md#database-base-de-datos)**
   - Allow port 3306 only from [Backend](../../otro/conceptos-tecnicos.md#backend)
   - Deny everything else

### Using Azure CLI

```bash
# Crear grupo de recursos
az group create --name myResourceGroup --location eastus

# Crear VNet
az network vnet create \
  --resource-group myResourceGroup \
  --name vnet-produccion \
  --address-prefix 10.0.0.0/16

# Crear subred Frontend
az network vnet subnet create \
  --resource-group myResourceGroup \
  --vnet-name vnet-produccion \
  --name subnet-frontend \
  --address-prefixes 10.0.1.0/24

# Crear subred Backend
az network vnet subnet create \
  --resource-group myResourceGroup \
  --vnet-name vnet-produccion \
  --name subnet-backend \
  --address-prefixes 10.0.2.0/24

# Crear NSG para Frontend
az network nsg create \
  --resource-group myResourceGroup \
  --name nsg-frontend

# Crear regla para permitir HTTP
az network nsg rule create \
  --resource-group myResourceGroup \
  --nsg-name nsg-frontend \
  --name allow-http \
  --priority 100 \
  --direction Inbound \
  --access Allow \
  --protocol Tcp \
  --destination-port-ranges 80

# Asociar NSG a subred
az network vnet subnet update \
  --resource-group myResourceGroup \
  --vnet-name vnet-produccion \
  --name subnet-frontend \
  --network-security-group nsg-frontend
```

### Using PowerShell

```powershell
# Variables
$resourceGroupName = "myResourceGroup"
$location = "eastus"
$vnetName = "vnet-produccion"
$vnetAddressSpace = "10.0.0.0/16"

# Crear grupo de recursos
New-AzResourceGroup -Name $resourceGroupName -Location $location

# Crear configuración de VNet
$subnetConfig = New-AzVirtualNetworkSubnetConfig `
  -Name "subnet-frontend" `
  -AddressPrefix "10.0.1.0/24"

# Crear VNet
$vnet = New-AzVirtualNetwork `
  -ResourceGroupName $resourceGroupName `
  -Name $vnetName `
  -AddressPrefix $vnetAddressSpace `
  -Subnet $subnetConfig `
  -Location $location

# Crear NSG
$nsg = New-AzNetworkSecurityGroup `
  -Name "nsg-frontend" `
  -ResourceGroupName $resourceGroupName `
  -Location $location

# Agregar regla
$nsgRule = New-AzNetworkSecurityRuleConfig `
  -Name "allow-http" `
  -Priority 100 `
  -Direction Inbound `
  -Access Allow `
  -Protocol Tcp `
  -SourcePortRange * `
  -DestinationPortRange 80 `
  -SourceAddressPrefix "*" `
  -DestinationAddressPrefix "*"

$nsg | Add-AzNetworkSecurityRuleConfig -Name "allow-http" -Direction Inbound `
  -Priority 100 -Access Allow -Protocol Tcp -SourceAddressPrefix "*" `
  -SourcePortRange "*" -DestinationAddressPrefix "*" -DestinationPortRange 80
```

## Best Practices

### 1. Address Space Planning
- ✅ Plan ahead, choose expandable IP ranges
- ✅ Use separate subnets for different functions
- ✅ Reserve space for future [VNet](../../otro/conceptos-tecnicos.md#vnet-red-virtual-de-azure) peerings
- ❌ Do not use very small address ranges

### 2. Security
- ✅ Implement NSGs in all subnets
- ✅ Use the principle of "least privilege" (minimum privilege)
- ✅ Regularly review [NSG](../../otro/conceptos-tecnicos.md#nsg-grupo-de-seguridad-de-red) rules
- ✅ Consider Azure [Firewall](../../otro/conceptos-tecnicos.md#firewall) for additional protection
- ❌ Do not allow all traffic by default

### 3. Monitoring and Logging
- ✅ Enable [NSG](../../otro/conceptos-tecnicos.md#nsg-grupo-de-seguridad-de-red) Flow Logs
- ✅ Use Azure Network Watcher for diagnostics
- ✅ Monitor network activity
- ✅ Configure alerts for network changes

### 4. Cost Optimization
- ✅ Use [VNet](../../otro/conceptos-tecnicos.md#vnet-red-virtual-de-azure) Peering instead of [VPN](../../otro/conceptos-tecnicos.md#vpn-red-privada-virtual) when possible
- ✅ Consolidate shared NSGs
- ✅ Remove unused resources
- ✅ Use Application Gateway for efficient load balancing

### 5. Scalability
- ✅ Divide your [VNet](../../otro/conceptos-tecnicos.md#vnet-red-virtual-de-azure) into small subnets (more granular delegation)
- ✅ Use multiple NSGs if needed
- ✅ Consider [VNet](../../otro/conceptos-tecnicos.md#vnet-red-virtual-de-azure) Peering to connect multiple VNets
- ✅ Plan for IP address capacity

## Integration with Other Azure Services

### Compute
- [Virtual Machines (VMs)](../../otro/conceptos-tecnicos.md#virtual-machine-vm)
- [App Service](../../otro/conceptos-tecnicos.md#app-service) (with [VNet](../../otro/conceptos-tecnicos.md#vnet-red-virtual-de-azure) injection)
- [Container](../../otro/conceptos-tecnicos.md#container-contenedor) Instances
- [Kubernetes Service (AKS)](../../otro/conceptos-tecnicos.md#kubernetes)

### Databases
- [Azure SQL Database](../../otro/conceptos-tecnicos.md#database-base-de-datos)
- [Azure Database for MySQL/PostgreSQL](../../otro/conceptos-tecnicos.md#database-base-de-datos)
- [Cosmos DB](../../otro/conceptos-tecnicos.md#database-base-de-datos)
- Redis Cache

### Storage
- [Blob Storage](../../otro/conceptos-tecnicos.md#blob-storage) (with [Service Endpoints](../../otro/conceptos-tecnicos.md#service-endpoint))
- File Shares
- Data Lake Storage

### Security
- Application Gateway
- [Azure Firewall](../../otro/conceptos-tecnicos.md#firewall)
- DDoS Protection
- Azure Bastion

## Limitations and Considerations

- **Maximum number of subnets per [VNet](../../otro/conceptos-tecnicos.md#vnet-red-virtual-de-azure)**: 3,000
- **Maximum number of NICs per [subnet](../../otro/conceptos-tecnicos.md#subred)**: No limit (but limited by virtual machines)
- **Maximum number of VNets per subscription**: 1,000 (can be increased by request)
- **Address ranges cannot be changed**: You must delete and recreate
- **Latency**: Global peering may have higher latency than regional

## Monitoring and Diagnostics

Azure provides several tools:

1. **Network Watcher (Network Monitoring)**
   - Connectivity diagnostics
   - Packet capture
   - [NSG](../../otro/conceptos-tecnicos.md#nsg-grupo-de-seguridad-de-red) flow analysis
   - Network topology

2. **Azure Monitor**
   - Network metrics
   - Alerts
   - Log Analytics

3. **[Application Insights](../../otro/conceptos-tecnicos.md#application-insights)**
   - Application performance
   - Distributed traces

## Conclusion

Azure Virtual Network is the foundation of any infrastructure in Azure. It provides isolation, security, and control over your private network in the cloud. With careful planning of the address space, robust implementation of security through NSGs, and intelligent use of subnets, you can create scalable, secure, and efficient architectures.

A well-designed [VNet](../../otro/conceptos-tecnicos.md#vnet-red-virtual-de-azure) facilitates the integration of multiple Azure services, provides secure connectivity with on-premises networks, and allows for the future growth of your infrastructure.

---

**For more information:**
- [Azure VNet Official Documentation](https://learn.microsoft.com/es-es/azure/virtual-network/virtual-networks-overview)
- [Azure Networking Best Practices](https://learn.microsoft.com/es-es/azure/cloud-adoption-framework/ready/azure-best-practices/network-segmentation-with-nvas)
- [Azure Network Watcher](https://learn.microsoft.com/es-es/azure/network-watcher/network-watcher-overview)

## References

- [Azure Virtual Network Documentation](https://learn.microsoft.com/azure/virtual-network/)
- [NSG Security Rules](https://learn.microsoft.com/azure/virtual-network/network-security-groups-overview)
- [VNet Peering](https://learn.microsoft.com/azure/virtual-network/virtual-network-peering-overview)
- [Azure CLI - Virtual Network Commands](https://learn.microsoft.com/cli/azure/network/vnet)
- [Azure PowerShell - Network Cmdlets](https://learn.microsoft.com/powershell/module/az.network/)

## Tags

- #Azure
- #[VNet](../../otro/conceptos-tecnicos.md#vnet-red-virtual-de-azure)
- #Networking
- #[Cloud](../../otro/conceptos-tecnicos.md#cloud-computacion-en-la-nube)
- #Security
- #Infrastructure