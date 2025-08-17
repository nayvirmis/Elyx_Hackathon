# Performance Optimization Prompt

## Context

With 945 messages and complex decision linking, needed performance optimization strategies for smooth user experience.

## Prompt Used

```
My React healthcare dashboard handles 945 messages with decision linking and real-time filtering. Need optimization strategies for:

1. Efficient message filtering when user clicks timeline events
2. Smooth scrolling to highlighted messages
3. Optimal rendering of conversation threads
4. Memory management for large datasets
5. Fast decision traceability searches

Technical constraints:
- React 18 with functional components and hooks
- No external state management library (keeping it simple)
- Recharts for data visualization
- Need to maintain 60fps interactions

Suggest specific React patterns and optimization techniques.
```

## Why This Prompt

- Demonstrates performance-conscious development
- Shows understanding of React optimization patterns
- Focuses on user experience quality
- Balances simplicity with performance needs

## Implementation Result

Implemented several optimizations:

- React.memo for expensive list components
- Efficient filtering algorithms with Set operations
- Smooth scrolling with refs and behavior: 'smooth'
- Optimized re-rendering with careful state management
- Lazy loading considerations for future scaling
- Debounced search operations for decision lookup
