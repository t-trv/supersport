"""products: sport, team, season, material (phục vụ bộ lọc dài)

Revision ID: 0007
Revises: 0006
"""
from alembic import op
import sqlalchemy as sa

revision = '0007'
down_revision = '0006'
branch_labels = None
depends_on = None

COLS = (('sport', 30), ('team', 80), ('season', 20), ('material', 60))


def upgrade() -> None:
    for name, n in COLS:
        op.add_column('products', sa.Column(name, sa.String(n), nullable=False, server_default=''))


def downgrade() -> None:
    for name, _ in reversed(COLS):
        op.drop_column('products', name)
