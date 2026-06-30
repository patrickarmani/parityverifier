# ParityVerifier Smart Contract (Hardhat)

Projeto da Aula 06 com contrato Solidity para verificar se um numero e par ou impar, com testes automatizados, deploy e verificacao na Sepolia.

## Visao geral

- Contrato: `contracts/OddOrEven.sol`
- Script de deploy: `scripts/deploy.ts`
- Modulo Ignition: `ignition/modules/OddOrEven.ts`
- Testes TypeScript: `test/OddOrEven.test.ts`
- Testes Solidity: `test/OddOrEven.t.sol`

## Requisitos

- Node.js 18+
- npm 9+

## Instalacao

```bash
npm install
```

## Configuracao de ambiente

Copie o exemplo e preencha as variaveis:

```bash
cp .env.example .env
```

Variaveis esperadas em `.env`:

- `SEPOLIA_PRIVATE_KEY`: chave da carteira (com ou sem prefixo `0x`)
- `SEPOLIA_RPC_URL`: endpoint RPC da Sepolia
- `ETHERSCAN_API_KEY`: chave da API do Etherscan para verificacao

## Comandos principais

### Compilar

```bash
npm run compile
```

### Testar

```bash
npm test
```

### Testar em rede local simulando mainnet

```bash
npm run test:mainnet
```

### Deploy na Sepolia

```bash
npm run deploy:sepolia
```

### Verificar no Etherscan (Sepolia)

```bash
npm run verify:sepolia -- <ENDERECO_DO_CONTRATO>
```

Exemplo:

```bash
npm run verify:sepolia -- 0x37d65B12906f01B995A7aad7f3303DF178Ea4e29
```

### Deploy via Ignition (Sepolia)

```bash
npm run ignition:sepolia
```

## Deploy realizado

Contrato publicado e verificado na Sepolia:

- Endereco: `0x37d65B12906f01B995A7aad7f3303DF178Ea4e29`
- Explorer: https://sepolia.etherscan.io/address/0x37d65B12906f01B995A7aad7f3303DF178Ea4e29#code

## Estrutura do projeto

```text
oddoreven/
├── contracts/
│   └── OddOrEven.sol
├── scripts/
│   └── deploy.ts
├── test/
│   ├── OddOrEven.test.ts
│   └── OddOrEven.t.sol
├── ignition/
│   └── modules/
│       └── OddOrEven.ts
├── .env
├── .env.example
├── hardhat.config.ts
├── package.json
└── tsconfig.json
```

## Video de apresentação no Youtube:

https://youtu.be/febPE-Zgx_w
