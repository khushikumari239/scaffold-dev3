import { HardhatRuntimeEnvironment } from "hardhat/types";
import { DeployFunction } from "hardhat-deploy/types";

const deployNewContract: DeployFunction = async function (hre: HardhatRuntimeEnvironment) {
  const { deployer } = await hre.getNamedAccounts();
  const { deploy, log } = hre.deployments;

  log("----------------------------------------------------");
  log("Deploying NewContract...");

  const deployment = await deploy("NewContract", {
    from: deployer,
    args: [],
    log: true,
    autoMine: true,
  });

  log(`✅ NewContract deployed at ${deployment.address}`);
  log("----------------------------------------------------");
};

export default deployNewContract;
deployNewContract.tags = ["NewContract"];
