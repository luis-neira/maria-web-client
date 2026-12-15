# Testing standards

Use the `testing-changes` skill and its required background, `principal-engineering`, when writing or changing any kind of test.

Use the `tdd` skill when writing new tests of any kind.

Choose the test level for the risk: use unit tests for focused logic and edge cases and integration tests for behavior across collaborating parts. Static checks complement these tests but do not verify application behavior. Favor useful confidence over test counts or coverage alone, and avoid duplicating cases already covered at an appropriate level.

## Unit tests

Use the `writing-unit-tests` skill. Use unit tests for focused logic and edge cases that can be verified clearly without exercising a larger user flow.

Test the unit's public behavior through its inputs and observable results. Avoid assertions about implementation details that can change without changing the behavior.

Use real project-owned collaborators where practical, and test doubles at external boundaries. Unit tests do not use real networks, filesystems, databases, clocks, or randomness.

## Integration tests

Favor integration tests for user-facing behavior: verify that related components and their collaborators work together to produce an observable result. Render the part of the application needed for the behavior, with its real project-owned collaborators and relevant providers; rendering the whole application is not required. Interact with the interface as a visitor would and assert what the visitor can observe rather than internal state or implementation details.

Mock as little as practical. Replace external boundaries, such as network requests to Maria API, when needed for reliable and controlled tests; exercise the client code that makes and handles those requests. A mocked API cannot establish that the client and real API work together, so use end-to-end tests when that confidence is needed.
