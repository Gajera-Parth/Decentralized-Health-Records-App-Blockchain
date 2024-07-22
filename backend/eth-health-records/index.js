import Web3 from "web3";
import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

// Middleware to parse JSON request bodies
app.use(bodyParser.json());

// Route to handle GET requests
app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.post("/book-appointment", (req, res) => {
  const data = req.body;
  console.log(data);

  res.status(200).json({
    message: "Appointment Created Successfully",
    data: data,
  });
});

// Start the server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}/`);
});

let abi = [
  {
    inputs: [
      {
        internalType: "string",
        name: "record",
        type: "string",
      },
      {
        internalType: "bytes32",
        name: "hashValue",
        type: "bytes32",
      },
    ],
    name: "store",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [],
    name: "retrieve",
    outputs: [
      {
        internalType: "string",
        name: "",
        type: "string",
      },
      {
        internalType: "bytes32",
        name: "",
        type: "bytes32",
      },
      {
        internalType: "bool",
        name: "",
        type: "bool",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
];

let contractAddress = "0x64A793151cBD1844Bdb95B494F92eD7eB1a69097";

var storeHashOnGanache = async function () {
  var web3 = new Web3(
    new Web3.providers.HttpProvider("http://127.0.0.1:7545/")
  );
  const accounts = await web3.eth.getAccounts();
  web3.eth.defaultAccount = accounts[0];
  console.log(web3.eth.defaultAccount);

  var myContract = new web3.eth.Contract(abi, contractAddress, {
    from: web3.eth.defaultAccount,
  });
  console.log(myContract);
  let content = "This is the content of a file.";
  let hash = web3.utils.keccak256(content);

  myContract.methods
    .store(content, hash)
    .send({ from: web3.eth.defaultAccount })
    .then(function (receivedHash) {
      console.log("hash received:", JSON.stringify(receivedHash));
    })
    .catch((error) => {
      console.log(error);
    });
};

var retrieveHashFromGanache = async function () {
  var web3 = new Web3(
    new Web3.providers.HttpProvider("http://127.0.0.1:7545/")
  );
  const accounts = await web3.eth.getAccounts();
  web3.eth.defaultAccount = accounts[0];
  console.log(web3.eth.defaultAccount);

  var myContract = new web3.eth.Contract(abi, contractAddress, {
    from: web3.eth.defaultAccount,
  });

  console.log(myContract);

  myContract.methods
    .retrieve()
    .call({ from: web3.eth.defaultAccount })
    .then(function (receivedData) {
      console.log("receivedData:", JSON.stringify(receivedData));
    })
    .catch((error) => {
      console.log(error);
    });
};

// storeHashOnGanache()
//   .then(() => {
//     setTimeout(function () {
//       retrieveHashFromGanache();
//     }, 1500);
//   })
//   .catch((msg) => {
//     console.log(msg);
//   });
