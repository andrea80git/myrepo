# Design

Visual and layout rules for **testapp**, the first web app in this workspace. Read this before building or changing the UI, and update it when a rule changes.

Status: testapp is a one-page web app.

## Product

- **What it is:** A small first web app for trying layout, type, color, and a few basic controls.
- **Who it's for:** The person building and reviewing this workspace.
- **How it should feel:** Calm, clear, simple.

## Scope

testapp is one web page:

- A short title and one-sentence description
- One primary action
- One secondary action
- A small status line that confirms the last action

Keep the first version local and static. No accounts, no backend, and no extra routes.

## Color

The background should be green.

| Role | Value | Use |
| --- | --- | --- |
| Background | `#2f9e44` | Page background. The background should be green. |
| Surface | `#ffffff` | Card behind the main content |
| Text | `#1c1917` | Headings and body |
| Secondary text | `#57534e` | Description and status |
| Border | `#e7e5e4` | Card edge and secondary button |
| Accent | `#0f766e` | Primary button and focus ring |
| Accent text | `#ffffff` | Text on the primary button |

- Use these values as CSS variables.
- Keep contrast at least 4.5:1 for body text, or 3:1 for large text.
- Use the accent for the main action and focus. The page background should be green.

## Typography

Use a system sans-serif stack: `ui-sans-serif, system-ui, sans-serif`.

| Role | Size | Weight |
| --- | --- | --- |
| Page title | 32px | 650 |
| Body | 16px | 400 |
| Buttons | 16px | 600 |
| Status | 14px | 400 |

- Line height is 1.5 for body text and 1.2 for the title.
- Keep the title to one line on a phone-width screen when possible.

## Layout

- Design for a 375px-wide screen first, then widen the card on larger screens.
- Center a single card with a max width of 28rem.
- Page padding: 24px.
- Card padding: 24px.
- Space between title and description: 8px.
- Space between description and buttons: 24px.
- Space between the two buttons: 12px.
- Buttons stack on small screens and can sit in a row from 480px up.

## Components

### Card

White surface, 1px border, 16px corner radius, no heavy shadow.

### Buttons

Both buttons are 44px tall, with 16px horizontal padding and a 10px corner radius.

- **Primary:** accent fill, white label. One per view. Label: `Start`.
- **Secondary:** white fill, border, dark label. Label: `Reset`.

Hover darkens the fill slightly. Keyboard focus uses a 2px accent outline with 2px offset.

### Status

Secondary text under the buttons. Default copy: `Ready.` After Start: `Started.` After Reset: `Ready.`

## Motion

Use a short color transition on hover and focus, about 150ms. If the user prefers reduced motion, skip the transition.

## Accessibility

- Every control works by keyboard.
- Use real `<button>` elements.
- The status line updates in text, not by color alone.
- The page has one `h1`.

## Out of scope

- Extra pages
- Dark mode in the first version
- Custom illustrations or icons
- Data saved to a server
