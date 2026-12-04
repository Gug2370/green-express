# Green Express ER diagram

This is a vector SVG conversion of the submitted Green Express ERD PDF.

![Green Express entity relationship diagram](ER-Diagram.svg)

[Open the SVG diagram](ER-Diagram.svg)

## Relationship notes

- One user can book zero or many shipments; each shipment belongs to one user.
- One service can be selected for zero or many shipments; each shipment uses one service.
- One shipment can have zero or many tracking history records; each history record belongs to one shipment.
- Contact messages are stored independently and are not linked to a user or shipment in the current schema.
- A shipment stores its own price as well as its service reference, preserving the amount saved when the booking is created.

## Tool reference

The diagram was created using [Lucidchart (Lucid)](https://lucid.app/).
