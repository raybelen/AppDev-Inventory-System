import { Header, Navigation } from "../../components/layout";
import "./items.css";

function Items() {
  return (
    <>
      <Header />
      <div className="items-layout">
        <Navigation />
        <div className="items-content">
          <h1>Items</h1>

          <div className="items-actions">
              <div className="items-actions-add">
                <button type="button" name="add-item">Add Item</button>
              </div>

              <div className="items-actions-remove">
                <button type="button" name="remove-item">Remove Item</button>
              </div>
            </div>
        </div>
      </div>
    </>
  );
}

export default Items;
