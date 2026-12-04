"""football kits: brand/gender/color/sizes on products, size on order items, reviews.skin_type -> fit

Revision ID: 0006
Revises: 0005
"""
from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql

revision = '0006'
down_revision = '0005'
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.add_column('products', sa.Column('brand', sa.String(60), nullable=False, server_default=''))
    op.add_column('products', sa.Column('gender', sa.String(20), nullable=False, server_default=''))
    op.add_column('products', sa.Column('color', sa.String(30), nullable=False, server_default=''))
    op.add_column('products', sa.Column('sizes', postgresql.ARRAY(sa.String()), nullable=False, server_default='{}'))
    op.add_column('order_items', sa.Column('size', sa.String(20), nullable=False, server_default=''))
    op.alter_column('reviews', 'skin_type', new_column_name='fit')


def downgrade() -> None:
    op.alter_column('reviews', 'fit', new_column_name='skin_type')
    op.drop_column('order_items', 'size')
    for c in ('sizes', 'color', 'gender', 'brand'):
        op.drop_column('products', c)
