#### Scalability Formal Definition

The measure of a system's ability to handle a growing amount of work, in a easy and cost effective way, by aadding resources to the system.

##### Vertical Scalability

Adding resources or upgrading the existing resources on a single computer, to allow our system to handle higher traffic or load.

**Pros:**

1. Any application can benefit from it
2. No code changes are required
3. The migration between different machines is very easy

**Cons:**

1. The scope of upgrade is limited
2. We are locked to a centralized system which cannot provide
   1. High Availability
   2. Fault Tolerance

##### Horizontal Scalability

Adding more resources in a form of new instances running on different machines, to allow our system to handle higher traffic or load.

**Pros:**

1. No limit on scalability
2. It's easy to add/remove machines
3. If designed correctly we get:
   1. High Availability
   2. Fault Tolerance

**Cons:**

1. Initial code changes may be required
2. Increased complexity, coordination overhead

#### Team/Organization Scalability

Increasing productivity while hiring more engineers into the team.

#### Reasons for Productivity Degradation

1. Many crowed meetings
2. Code merge conflict
3. Business Complexity - Loger ramp up time
4. Testing is harder and slower
5. Releases become very risky
