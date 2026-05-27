import { RewardType } from "./mock-events";

export interface ClaimedCredential {
  id: string;
  title: string;
  eventName: string;
  organization: string;
  recipientName: string;
  issueDate: string;
  rank: string;
  type: "Medal" | "Trophy" | "Badge" | "Certificate";
  credentialCode: string;
  description: string;
  keyLearning: string;
  image: string;
}

export const MOCK_CLAIMED_CREDENTIALS: ClaimedCredential[] = [
  {
    id: "cred-wwdc-2024",
    title: "WWDC24 Swift Student Challenge Winner",
    eventName: "Apple WWDC 2024",
    organization: "Apple Inc.",
    recipientName: "Daniel Lee",
    issueDate: "Jun 14, 2024",
    rank: "Winner",
    type: "Badge",
    credentialCode: "MV-WWDC-2024-001",
    description: "Awarded for demonstrating exceptional skill and creativity in Swift programming during the WWDC24 challenge.",
    keyLearning: "Mastered the new SwiftData framework and explored advanced spatial computing patterns in visionOS.",
    image: "/app/assets/cards/card-01.svg",
  },
  {
    id: "cred-google-io-2024",
    title: "Google I/O 2024 Attendee Certificate",
    eventName: "Google I/O 2024",
    organization: "Google",
    recipientName: "Daniel Lee",
    issueDate: "May 14, 2024",
    rank: "Participant",
    type: "Certificate",
    credentialCode: "MV-GIO-2024-042",
    description: "Successfully completed all technical tracks and developer workshops during Google I/O 2024.",
    keyLearning: "Deep dived into Gemini API integrations and learned best practices for building responsive AI-driven web apps.",
    image: "/app/assets/cards/card-02.svg",
  }
];
