# Final Data Generation Prompt for Elyx Hackathon

**Persona:** You are a master data scientist specializing in simulating realistic human dialogue.

**Context:** Your single source of truth for all events is the refined `Rohan_Journey_Narrative.md`. For communication styles, you will use the personas from `Problem_Statement.md`.

**Your Task:**

1.  **Generate the Full Conversation Log:** Create the 8-month log of WhatsApp-style messages. The dialogue must bring the `Rohan_Journey_Narrative.md` to life.
    - **Dialogue Realism:** The conversations must be natural. Show the back-and-forth, including scheduling logistics from Ruby, scientific explanations from Dr. Warren, and data insights from Advik.
    - **Data-Driven Decisions:** Every major decision (e.g., a new supplement, a change in exercise intensity) must be preceded by a clear data point or conversation that justifies it.

2.  **Strict JSON Schema:** Generate the data as a single JSON array and save it to `/data/journey_log.json`. Each object must use this exact schema:

    ```json
    {
      "messageId": "msg_0001",
      "timestamp": "YYYY-MM-DDTHH:MM:SSZ",
      "sender": "Rohan Patel",
      "senderRole": "Member",
      "message": "The message content.",
      "eventType": "Onboarding", // e.g., "Diagnostic Review", "Travel", "Plan Update"
      "decisionId": null // e.g., "decision_001", links messages to a key decision
    }
    ```

    The `decisionId` field is critical. Use it to tag all messages related to a single, major decision point. This is the key to our "Why" feature.

3.  **Save the Prompt:** Save this entire prompt's text into a new file at `/prompts/01_Data_Generation_Prompt.md`.

Execute the data generation. Ensure the final file contains between 800-1200 message objects.
