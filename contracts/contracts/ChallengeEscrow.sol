// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

/**
 * @title ChallengeEscrow
 * @notice Escrow contract for peer-to-peer prediction challenges
 * @dev Inspired by Azuro Protocol's escrow mechanisms
 */
contract ChallengeEscrow is ReentrancyGuard, Ownable {
    // Challenge structure
    struct Challenge {
        address creator;
        address opponent;
        uint256 creatorStake;
        uint256 opponentStake;
        bool creatorSide; // true = yes, false = no
        bool opponentSide;
        bool resolved;
        address winner;
        uint256 expiresAt;
        string marketId; // Polymarket market ID or condition ID
        uint8 oracleType; // 0 = Polymarket, 1 = Azuro, 2 = Chainlink
    }

    // Mapping of challenge ID to Challenge
    mapping(bytes32 => Challenge) public challenges;
    
    // Mapping of user to total locked funds
    mapping(address => uint256) public lockedFunds;
    
    // Native token (ETH/MATIC) address
    address public constant NATIVE_TOKEN = address(0);
    
    // Events
    event ChallengeCreated(
        bytes32 indexed challengeId,
        address indexed creator,
        uint256 stake,
        bool side,
        uint256 expiresAt
    );
    
    event ChallengeAccepted(
        bytes32 indexed challengeId,
        address indexed opponent,
        uint256 stake,
        bool side
    );
    
    event ChallengeResolved(
        bytes32 indexed challengeId,
        address indexed winner,
        uint256 amount
    );
    
    event ChallengeExpired(bytes32 indexed challengeId);
    
    /**
     * @notice Create a new challenge
     * @param challengeId Unique challenge identifier
     * @param opponent Opponent address (can be zero for open challenges)
     * @param stake Stake amount in wei
     * @param side Creator's side (true = yes, false = no)
     * @param expiresAt Expiry timestamp
     * @param marketId Market or condition ID
     * @param oracleType Oracle type (0=Polymarket, 1=Azuro, 2=Chainlink)
     */
    function createChallenge(
        bytes32 challengeId,
        address opponent,
        uint256 stake,
        bool side,
        uint256 expiresAt,
        string memory marketId,
        uint8 oracleType
    ) external payable nonReentrant {
        require(challenges[challengeId].creator == address(0), "Challenge exists");
        require(stake > 0, "Stake must be > 0");
        require(expiresAt > block.timestamp, "Invalid expiry");
        require(msg.value >= stake, "Insufficient funds");
        
        challenges[challengeId] = Challenge({
            creator: msg.sender,
            opponent: opponent,
            creatorStake: stake,
            opponentStake: 0,
            creatorSide: side,
            opponentSide: false,
            resolved: false,
            winner: address(0),
            expiresAt: expiresAt,
            marketId: marketId,
            oracleType: oracleType
        });
        
        lockedFunds[msg.sender] += stake;
        
        emit ChallengeCreated(challengeId, msg.sender, stake, side, expiresAt);
    }
    
    /**
     * @notice Accept a challenge
     * @param challengeId Challenge ID to accept
     * @param stake Opponent's stake amount
     * @param side Opponent's side (true = yes, false = no)
     */
    function acceptChallenge(
        bytes32 challengeId,
        uint256 stake,
        bool side
    ) external payable nonReentrant {
        Challenge storage challenge = challenges[challengeId];
        
        require(challenge.creator != address(0), "Challenge not found");
        require(challenge.opponent == address(0) || challenge.opponent == msg.sender, "Not authorized");
        require(challenge.opponentStake == 0, "Already accepted");
        require(!challenge.resolved, "Already resolved");
        require(block.timestamp < challenge.expiresAt, "Expired");
        require(msg.value >= stake, "Insufficient funds");
        
        challenge.opponent = msg.sender;
        challenge.opponentStake = stake;
        challenge.opponentSide = side;
        
        lockedFunds[msg.sender] += stake;
        
        emit ChallengeAccepted(challengeId, msg.sender, stake, side);
    }
    
    /**
     * @notice Resolve a challenge and pay winner
     * @param challengeId Challenge ID to resolve
     * @param winner Winner address
     */
    function resolveChallenge(
        bytes32 challengeId,
        address winner
    ) external onlyOwner nonReentrant {
        Challenge storage challenge = challenges[challengeId];
        
        require(challenge.creator != address(0), "Challenge not found");
        require(challenge.opponentStake > 0, "Not accepted");
        require(!challenge.resolved, "Already resolved");
        require(winner == challenge.creator || winner == challenge.opponent, "Invalid winner");
        
        challenge.resolved = true;
        challenge.winner = winner;
        
        uint256 totalAmount = challenge.creatorStake + challenge.opponentStake;
        
        // Update locked funds
        lockedFunds[challenge.creator] -= challenge.creatorStake;
        lockedFunds[challenge.opponent] -= challenge.opponentStake;
        
        // Pay winner
        (bool success, ) = winner.call{value: totalAmount}("");
        require(success, "Transfer failed");
        
        emit ChallengeResolved(challengeId, winner, totalAmount);
    }
    
    /**
     * @notice Expire a challenge and refund creator
     * @param challengeId Challenge ID to expire
     */
    function expireChallenge(bytes32 challengeId) external nonReentrant {
        Challenge storage challenge = challenges[challengeId];
        
        require(challenge.creator != address(0), "Challenge not found");
        require(challenge.opponentStake == 0, "Already accepted");
        require(block.timestamp >= challenge.expiresAt, "Not expired");
        require(!challenge.resolved, "Already resolved");
        
        challenge.resolved = true;
        
        lockedFunds[challenge.creator] -= challenge.creatorStake;
        
        // Refund creator
        (bool success, ) = challenge.creator.call{value: challenge.creatorStake}("");
        require(success, "Transfer failed");
        
        emit ChallengeExpired(challengeId);
    }
    
    /**
     * @notice Get challenge details
     */
    function getChallenge(bytes32 challengeId) external view returns (Challenge memory) {
        return challenges[challengeId];
    }
}

