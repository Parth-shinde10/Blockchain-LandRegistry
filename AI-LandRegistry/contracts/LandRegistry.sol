// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/extensions/AccessControlEnumerable.sol";


contract LandRegistry is AccessControlEnumerable {


    bytes32 public constant ADMIN_ROLE = DEFAULT_ADMIN_ROLE;

    enum Status { None, Pending, Approved, Rejected }

    struct Land {
        uint256 id;
        string ownerName;       // declared owner name (submitted by applicant)
        string location;
        uint256 price;          // in wei
        address ownerAddress;   // actual owner address (set on approval)
        address applicant;      // who submitted the request
        string ipfsHash;        // IPFS CID of documents
        Status status;
        bool isAvailable;
    }

    mapping(uint256 => Land) public lands;
    uint256[] private pendingIds; // keep internal, expose via getter

    event RegistrationSubmitted(uint256 indexed id, address indexed applicant, string ipfsHash);
    event RegistrationApproved(uint256 indexed id, address indexed owner);
    event RegistrationRejected(uint256 indexed id, address indexed applicant);
    event LandBought(uint256 indexed id, address indexed buyer, uint256 price);

    constructor() {
        _grantRole(ADMIN_ROLE, msg.sender); // deployer is admin
    }

    // ---------------------------------------------------------------------
    // USER FUNCTIONS
    // ---------------------------------------------------------------------

    /// @notice Submit a new land registration (pending approval)
    function submitRegistration(
        uint256 _id,
        string calldata _ownerName,
        string calldata _location,
        uint256 _price,
        string calldata _ipfsHash
    ) external {
        require(lands[_id].status == Status.None, "Land ID already used");
        require(bytes(_ipfsHash).length > 0, "Document hash required");
        require(_price > 0, "Price must be > 0");

        lands[_id] = Land({
            id: _id,
            ownerName: _ownerName,
            location: _location,
            price: _price,
            ownerAddress: address(0),
            applicant: msg.sender,
            ipfsHash: _ipfsHash,
            status: Status.Pending,
            isAvailable: false
        });

        pendingIds.push(_id);
        emit RegistrationSubmitted(_id, msg.sender, _ipfsHash);
    }

    // ---------------------------------------------------------------------
    // ADMIN FUNCTIONS
    // ---------------------------------------------------------------------

    /// @notice Approve a pending land registration
    function approveRegistration(uint256 _id) external onlyRole(ADMIN_ROLE) {
        Land storage land = lands[_id];
        require(land.status == Status.Pending, "Not pending");

        land.ownerAddress = land.applicant;
        land.status = Status.Approved;
        land.isAvailable = true;

        _removePendingId(_id);

        emit RegistrationApproved(_id, land.ownerAddress);
    }

    /// @notice Reject a pending land registration
    function rejectRegistration(uint256 _id) external onlyRole(ADMIN_ROLE) {
        Land storage land = lands[_id];
        require(land.status == Status.Pending, "Not pending");

        land.status = Status.Rejected;

        _removePendingId(_id);

        emit RegistrationRejected(_id, land.applicant);
    }

    /// @notice Admin can flip availability manually (optional)
    function setAvailability(uint256 _id, bool _available) external onlyRole(ADMIN_ROLE) {
        require(lands[_id].status == Status.Approved, "Land must be approved first");
        lands[_id].isAvailable = _available;
    }

    /// ✅ Verify if a given document hash matches the one stored for a land
    function verifyDocument(uint256 _id, string calldata _ipfsHash)
        external
        view
        onlyRole(ADMIN_ROLE)
        returns (bool)
    {
        Land storage land = lands[_id];
        require(land.status != Status.None, "Land not found");
        return (keccak256(bytes(land.ipfsHash)) == keccak256(bytes(_ipfsHash)));
    }

    // ---------------------------------------------------------------------
    // PUBLIC / VIEW FUNCTIONS
    // ---------------------------------------------------------------------

    /// @notice Returns all pending IDs
    function getPendingIds() external view returns (uint256[] memory) {
        return pendingIds;
    }

    /// @notice Fetch full land data
    function getLand(uint256 _id)
        external
        view
        returns (
            uint256 id,
            string memory ownerName,
            string memory location,
            uint256 price,
            address ownerAddress,
            address applicant,
            string memory ipfsHash,
            Status status,
            bool isAvailable
        )
    {
        Land storage land = lands[_id];
        return (
            land.id,
            land.ownerName,
            land.location,
            land.price,
            land.ownerAddress,
            land.applicant,
            land.ipfsHash,
            land.status,
            land.isAvailable
        );
    }

    /// ✅ Expose current admin (used by frontend for admin panel)
    function getAdmin() external view returns (address) {
        return getRoleMember(ADMIN_ROLE, 0);
    }

    // ---------------------------------------------------------------------
    // TRANSACTIONS
    // ---------------------------------------------------------------------

    /// @notice Buy an approved land (payable)
    function buyLand(uint256 _id) external payable {
        Land storage land = lands[_id];
        require(land.status == Status.Approved, "Land not available");
        require(land.isAvailable, "Not available for sale");
        require(msg.value >= land.price, "Insufficient payment");
        require(land.ownerAddress != address(0), "No owner set");

        address payable seller = payable(land.ownerAddress);

        // Transfer ownership
        land.ownerAddress = msg.sender;
        land.isAvailable = false;

        // Transfer funds to seller
        seller.transfer(msg.value);

        emit LandBought(_id, msg.sender, msg.value);
    }

    // ---------------------------------------------------------------------
    // INTERNAL HELPER FUNCTIONS
    // ---------------------------------------------------------------------

    /// @dev Remove land ID from pending list after approval/rejection
    function _removePendingId(uint256 _id) internal {
        uint256 length = pendingIds.length;
        for (uint256 i = 0; i < length; i++) {
            if (pendingIds[i] == _id) {
                pendingIds[i] = pendingIds[length - 1];
                pendingIds.pop();
                break;
            }
        }
    }
}
