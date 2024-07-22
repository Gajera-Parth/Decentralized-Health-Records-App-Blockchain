import Web3 from "web3";
import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

// Middleware to parse JSON request bodies
app.use(bodyParser.json());

// Smart contract ABI and address
let abi = [
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "_name",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "_specialization",
				"type": "string"
			},
			{
				"internalType": "address",
				"name": "_doctorAddress",
				"type": "address"
			}
		],
		"name": "addDoctor",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"stateMutability": "nonpayable",
		"type": "constructor"
	},
	{
		"inputs": [],
		"name": "admin",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "doctorCount",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "doctors",
		"outputs": [
			{
				"internalType": "string",
				"name": "name",
				"type": "string"
			},
			{
				"internalType": "uint256",
				"name": "id",
				"type": "uint256"
			},
			{
				"internalType": "string",
				"name": "specialization",
				"type": "string"
			},
			{
				"internalType": "address",
				"name": "doctorAddress",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "getAllDoctors",
		"outputs": [
			{
				"components": [
					{
						"internalType": "string",
						"name": "name",
						"type": "string"
					},
					{
						"internalType": "uint256",
						"name": "id",
						"type": "uint256"
					},
					{
						"internalType": "string",
						"name": "specialization",
						"type": "string"
					},
					{
						"internalType": "address",
						"name": "doctorAddress",
						"type": "address"
					}
				],
				"internalType": "struct AddDoctor.Doctor[]",
				"name": "",
				"type": "tuple[]"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_doctorId",
				"type": "uint256"
			}
		],
		"name": "getDoctor",
		"outputs": [
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			},
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
];

let contractAddress = "0x5d8C8854F188f06D873CE829d1237B35593C25c9";

// Initialize Web3 and contract
const web3 = new Web3(new Web3.providers.HttpProvider("http://127.0.0.1:7545/"));

let myContract;
web3.eth.getAccounts().then(accounts => {
  web3.eth.defaultAccount = accounts[0];
  myContract = new web3.eth.Contract(abi, contractAddress, {
    from: web3.eth.defaultAccount,
  });
});

// Route to handle GET requests
app.get("/", (req, res) => {
  res.send("Hello, World!");
});

// Route to handle adding a doctor
app.post("/api/addDoctor", (req, res) => {
  const { name, specialization, doctorAddress } = req.body;

  myContract.methods
    .addDoctor(name, specialization, doctorAddress)
    .send({ from: web3.eth.defaultAccount })
    .then(receipt => {
      // Convert BigInt values to strings
      const serializedReceipt = JSON.parse(JSON.stringify(receipt, (key, value) => 
        typeof value === 'bigint' ? value.toString() : value
      ));

      res.status(201).json({
        message: "Doctor added successfully",
        receipt: serializedReceipt
      });
    })
    .catch(error => {
      console.error(error);
      res.status(500).json({
        message: "Failed to add doctor",
        error: error.toString()
      });
    });
});

// Route to get all doctors
app.get("/api/getAllDoctors", (req, res) => {
  myContract.methods
    .getAllDoctors()
    .call()
    .then(doctors => {
      // Convert BigInt values to strings in doctor details
      const serializedDoctors = doctors.map(doctor => ({
        name: doctor.name,
        id: doctor.id.toString(),
        specialization: doctor.specialization,
        doctorAddress: doctor.doctorAddress
      }));

      res.status(200).json({
        message: "Doctors retrieved successfully",
        doctors: serializedDoctors
      });
    })
    .catch(error => {
      console.error(error);
      res.status(500).json({
        message: "Failed to retrieve doctors",
        error: error.toString()
      });
    });
});

// Start the server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}/`);
});
