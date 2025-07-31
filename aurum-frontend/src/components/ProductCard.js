import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ANIMATION_CLASSES } from '../utils/constants';
import './ProductCard.css';

const ProductCard = ({ product, onEdit, onDelete, organizationName }) => {
  const navigate = useNavigate();

  const handleViewDetails = () => {
    navigate(`/products/${product.id}`);
  };

  return (
    <div className={`product-card ${ANIMATION_CLASSES.ZOOM_IN}`}>
      <div className="product-image">
        {product.imageData ? (
          <img 
            src={`data:${product.imageContentType || 'image/jpeg'};base64,${product.imageData}`} 
            alt={product.name} 
          />
        ) : product.imageUrl ? (
          <img src={product.imageUrl} alt={product.name} />
        ) : (
          <div className="product-placeholder">
            <span>📿</span>
          </div>
        )}
      </div>
      
      <div className="product-content">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        
        <div className="product-details">
          <div className="product-info">
            <span className="product-price">₹{product.price}</span>
            <span className="product-weight">{product.weight}g</span>
          </div>
          
          <div className="product-meta">
            <span className="product-type">{product.itemType}</span>
            <span className="product-metal">{product.metalType}</span>
          </div>
          
          <div className="product-stock">
            <span className="stock-label">Stock:</span>
            <span className={`stock-quantity ${product.quantity > 0 ? 'in-stock' : 'out-of-stock'}`}>
              {product.quantity}
            </span>
          </div>

          {/* Organization Information */}
          {organizationName && (
            <div className="product-organization">
              <span className="org-label">Organization:</span>
              <span className="org-name">{organizationName}</span>
            </div>
          )}
        </div>
        
        <div className="product-actions">
          <button onClick={handleViewDetails} className="btn btn-primary">
            View Details
          </button>
          {onEdit && (
            <button onClick={() => onEdit(product)} className="btn btn-secondary">
              Edit
            </button>
          )}
          {onDelete && (
            <button onClick={() => onDelete(product.id)} className="btn btn-secondary">
              Delete
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard; 