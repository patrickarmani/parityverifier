import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const OddOrEvenModule = buildModule("OddOrEvenModule", (m) => {
  const oddOrEven = m.contract("OddOrEven");
  return { oddOrEven };
});

export default OddOrEvenModule;
