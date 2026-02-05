import React, { useMemo, useState } from 'react';

type AppService = 'DELIVERY' | 'RIDE' | 'WORKERS';
type AppRole = 'CUSTOMER' | 'RESTAURANT' | 'RIDER' | 'WORKER' | 'ADMIN';

type ApprovalStatus = 'PENDING' | 'APPROVED';
type DeliveryStatus = 'PLACED' | 'ACCEPTED' | 'PICKED_UP' | 'DELIVERED';
type RideStatus = 'REQUESTED' | 'ACCEPTED' | 'COMPLETED';
type WorkerJobStatus = 'ALERTED' | 'ACCEPTED' | 'COMPLETED';

interface FoodItem {
  id: string;
  name: string;
  price: number;
  restaurantId: string;
}

interface DeliveryOrder {
  id: string;
  customerName: string;
  address: string;
  restaurantId: string;
  itemIds: string[];
  status: DeliveryStatus;
  riderId?: string;
}

interface Restaurant {
  id: string;
  name: string;
  status: ApprovalStatus;
}

interface DeliveryRider {
  id: string;
  name: string;
  status: ApprovalStatus;
}

interface RideRequest {
  id: string;
  passengerName: string;
  pickup: string;
  dropoff: string;
  status: RideStatus;
  riderId?: string;
}

interface WorkerProfile {
  id: string;
  name: string;
  skill: string;
  location: string;
  status: ApprovalStatus;
}

interface WorkerJob {
  id: string;
  customerName: string;
  customerContact: string;
  skill: string;
  location: string;
  status: WorkerJobStatus;
  workerId?: string;
}

const chipButton = {
  border: '1px solid #d1d5db',
  borderRadius: 999,
  padding: '8px 14px',
  background: '#fff',
  cursor: 'pointer',
  fontWeight: 700,
} as const;

const cardStyle = {
  background: '#fff',
  borderRadius: 16,
  border: '1px solid #e5e7eb',
  padding: 16,
  marginBottom: 14,
} as const;

const App: React.FC = () => {
  const [service, setService] = useState<AppService>('DELIVERY');
  const [role, setRole] = useState<AppRole>('CUSTOMER');

  const [restaurants, setRestaurants] = useState<Restaurant[]>([
    { id: 'res-1', name: 'DialMe Kitchen', status: 'APPROVED' },
  ]);
  const [deliveryRiders, setDeliveryRiders] = useState<DeliveryRider[]>([
    { id: 'dr-1', name: 'Nuwan', status: 'APPROVED' },
  ]);
  const [foodItems, setFoodItems] = useState<FoodItem[]>([
    { id: 'item-1', name: 'Chicken Kottu', price: 1450, restaurantId: 'res-1' },
  ]);
  const [deliveryOrders, setDeliveryOrders] = useState<DeliveryOrder[]>([]);

  const [rideRiders, setRideRiders] = useState<DeliveryRider[]>([
    { id: 'rr-1', name: 'Sahan', status: 'APPROVED' },
  ]);
  const [rideRequests, setRideRequests] = useState<RideRequest[]>([]);

  const [workers, setWorkers] = useState<WorkerProfile[]>([
    { id: 'wk-1', name: 'Ayesh', skill: 'electrician', location: 'Colombo 07', status: 'APPROVED' },
  ]);
  const [workerJobs, setWorkerJobs] = useState<WorkerJob[]>([]);

  const [newRestaurant, setNewRestaurant] = useState('');
  const [newFoodName, setNewFoodName] = useState('');
  const [newFoodPrice, setNewFoodPrice] = useState('');
  const [selectedRestaurantId, setSelectedRestaurantId] = useState('res-1');
  const [customerName, setCustomerName] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [selectedItemId, setSelectedItemId] = useState('item-1');

  const [passengerName, setPassengerName] = useState('');
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');

  const [workerName, setWorkerName] = useState('');
  const [workerSkill, setWorkerSkill] = useState('electrician');
  const [workerLocation, setWorkerLocation] = useState('');
  const [findSkill, setFindSkill] = useState('electrician');
  const [findLocation, setFindLocation] = useState('');
  const [jobCustomerName, setJobCustomerName] = useState('');
  const [jobCustomerContact, setJobCustomerContact] = useState('');

  const approvedDeliveryRiders = useMemo(
    () => deliveryRiders.filter((r) => r.status === 'APPROVED'),
    [deliveryRiders],
  );

  const approvedRideRiders = useMemo(() => rideRiders.filter((r) => r.status === 'APPROVED'), [rideRiders]);

  const approvedWorkers = useMemo(() => workers.filter((w) => w.status === 'APPROVED'), [workers]);

  const addRestaurant = () => {
    if (!newRestaurant.trim()) return;
    setRestaurants((prev) => [...prev, { id: `res-${Date.now()}`, name: newRestaurant.trim(), status: 'PENDING' }]);
    setNewRestaurant('');
  };

  const addFoodItem = () => {
    if (!newFoodName.trim() || !newFoodPrice || !selectedRestaurantId) return;
    setFoodItems((prev) => [
      ...prev,
      { id: `item-${Date.now()}`, name: newFoodName.trim(), price: Number(newFoodPrice), restaurantId: selectedRestaurantId },
    ]);
    setNewFoodName('');
    setNewFoodPrice('');
  };

  const createFoodOrder = () => {
    if (!customerName || !customerAddress || !selectedItemId) return;
    const item = foodItems.find((f) => f.id === selectedItemId);
    if (!item) return;
    setDeliveryOrders((prev) => [
      ...prev,
      {
        id: `ord-${Date.now()}`,
        customerName,
        address: customerAddress,
        restaurantId: item.restaurantId,
        itemIds: [item.id],
        status: 'PLACED',
      },
    ]);
  };

  const createRideRequest = () => {
    if (!passengerName || !pickup || !dropoff) return;
    setRideRequests((prev) => [
      ...prev,
      { id: `ride-${Date.now()}`, passengerName, pickup, dropoff, status: 'REQUESTED' },
    ]);
  };

  const registerWorker = () => {
    if (!workerName || !workerLocation) return;
    setWorkers((prev) => [
      ...prev,
      {
        id: `wk-${Date.now()}`,
        name: workerName,
        skill: workerSkill.toLowerCase(),
        location: workerLocation,
        status: 'PENDING',
      },
    ]);
    setWorkerName('');
    setWorkerLocation('');
  };

  const alertNearbyWorkers = () => {
    if (!jobCustomerName || !jobCustomerContact || !findLocation) return;
    const nearby = approvedWorkers.filter(
      (w) => w.skill === findSkill.toLowerCase() && w.location.toLowerCase().includes(findLocation.toLowerCase()),
    );
    if (!nearby.length) return;
    setWorkerJobs((prev) => [
      ...prev,
      {
        id: `job-${Date.now()}`,
        customerName: jobCustomerName,
        customerContact: jobCustomerContact,
        skill: findSkill.toLowerCase(),
        location: findLocation,
        status: 'ALERTED',
      },
    ]);
  };

  const serviceTitle = {
    DELIVERY: 'Delivery Service',
    RIDE: 'DialMe Rider',
    WORKERS: 'DialMe Workers',
  }[service];

  return (
    <div style={{ maxWidth: 920, margin: '0 auto', padding: 16, fontFamily: 'Inter, Arial, sans-serif' }}>
      <div style={{ ...cardStyle, background: '#111827', color: '#fff' }}>
        <h1 style={{ margin: 0 }}>DialMe Android Super App Prototype</h1>
        <p style={{ marginBottom: 0, opacity: 0.85 }}>
          Covers food delivery, passenger rides, and nearby worker dispatch with admin monitoring and approvals.
        </p>
      </div>

      <div style={{ ...cardStyle, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
        {(['DELIVERY', 'RIDE', 'WORKERS'] as AppService[]).map((item) => (
          <button
            key={item}
            onClick={() => setService(item)}
            style={{ ...chipButton, background: service === item ? '#111827' : '#fff', color: service === item ? '#fff' : '#111827' }}
          >
            {item}
          </button>
        ))}
      </div>

      <div style={{ ...cardStyle, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
        {(['CUSTOMER', 'RESTAURANT', 'RIDER', 'WORKER', 'ADMIN'] as AppRole[]).map((item) => (
          <button
            key={item}
            onClick={() => setRole(item)}
            style={{ ...chipButton, background: role === item ? '#2563eb' : '#fff', color: role === item ? '#fff' : '#1f2937' }}
          >
            {item}
          </button>
        ))}
      </div>

      <h2>{serviceTitle} • {role} View</h2>

      {service === 'DELIVERY' && role === 'RESTAURANT' && (
        <>
          <div style={cardStyle}>
            <h3>Restaurant Onboarding</h3>
            <input placeholder="Restaurant name" value={newRestaurant} onChange={(e) => setNewRestaurant(e.target.value)} />
            <button onClick={addRestaurant} style={{ marginLeft: 8 }}>Submit for approval</button>
          </div>
          <div style={cardStyle}>
            <h3>Create Food Items</h3>
            <select value={selectedRestaurantId} onChange={(e) => setSelectedRestaurantId(e.target.value)}>
              {restaurants.filter((r) => r.status === 'APPROVED').map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
            </select>
            <input placeholder="Food item" value={newFoodName} onChange={(e) => setNewFoodName(e.target.value)} style={{ marginLeft: 8 }} />
            <input placeholder="Price" type="number" value={newFoodPrice} onChange={(e) => setNewFoodPrice(e.target.value)} style={{ marginLeft: 8 }} />
            <button onClick={addFoodItem} style={{ marginLeft: 8 }}>Add item</button>
          </div>
        </>
      )}

      {service === 'DELIVERY' && role === 'CUSTOMER' && (
        <div style={cardStyle}>
          <h3>Order Food</h3>
          <input placeholder="Your name" value={customerName} onChange={(e) => setCustomerName(e.target.value)} />
          <input placeholder="Delivery address" value={customerAddress} onChange={(e) => setCustomerAddress(e.target.value)} style={{ marginLeft: 8 }} />
          <select value={selectedItemId} onChange={(e) => setSelectedItemId(e.target.value)} style={{ marginLeft: 8 }}>
            {foodItems.map((f) => <option key={f.id} value={f.id}>{f.name} - LKR {f.price}</option>)}
          </select>
          <button onClick={createFoodOrder} style={{ marginLeft: 8 }}>Place order</button>
        </div>
      )}

      {service === 'DELIVERY' && role === 'RIDER' && (
        <div style={cardStyle}>
          <h3>Delivery Rider Flow</h3>
          {deliveryOrders.map((order) => (
            <div key={order.id} style={{ border: '1px solid #e5e7eb', borderRadius: 8, padding: 10, marginBottom: 8 }}>
              <strong>{order.customerName}</strong> • {order.address} • {order.status}
              {order.status === 'PLACED' && approvedDeliveryRiders[0] && (
                <button
                  onClick={() => setDeliveryOrders((prev) => prev.map((o) => o.id === order.id ? { ...o, status: 'ACCEPTED', riderId: approvedDeliveryRiders[0].id } : o))}
                  style={{ marginLeft: 8 }}
                >Accept</button>
              )}
              {order.status === 'ACCEPTED' && (
                <button onClick={() => setDeliveryOrders((prev) => prev.map((o) => o.id === order.id ? { ...o, status: 'PICKED_UP' } : o))} style={{ marginLeft: 8 }}>Picked up</button>
              )}
              {order.status === 'PICKED_UP' && (
                <button onClick={() => setDeliveryOrders((prev) => prev.map((o) => o.id === order.id ? { ...o, status: 'DELIVERED' } : o))} style={{ marginLeft: 8 }}>Complete delivery</button>
              )}
            </div>
          ))}
        </div>
      )}

      {service === 'RIDE' && role === 'CUSTOMER' && (
        <div style={cardStyle}>
          <h3>Passenger Ride Request</h3>
          <input placeholder="Passenger name" value={passengerName} onChange={(e) => setPassengerName(e.target.value)} />
          <input placeholder="Pickup" value={pickup} onChange={(e) => setPickup(e.target.value)} style={{ marginLeft: 8 }} />
          <input placeholder="Dropoff" value={dropoff} onChange={(e) => setDropoff(e.target.value)} style={{ marginLeft: 8 }} />
          <button onClick={createRideRequest} style={{ marginLeft: 8 }}>Request ride</button>
        </div>
      )}

      {service === 'RIDE' && role === 'RIDER' && (
        <div style={cardStyle}>
          <h3>Rider Accept & Complete</h3>
          {rideRequests.map((request) => (
            <div key={request.id} style={{ border: '1px solid #e5e7eb', borderRadius: 8, padding: 10, marginBottom: 8 }}>
              <strong>{request.passengerName}</strong> • {request.pickup} → {request.dropoff} • {request.status}
              {request.status === 'REQUESTED' && approvedRideRiders[0] && (
                <button onClick={() => setRideRequests((prev) => prev.map((r) => r.id === request.id ? { ...r, status: 'ACCEPTED', riderId: approvedRideRiders[0].id } : r))} style={{ marginLeft: 8 }}>Accept</button>
              )}
              {request.status === 'ACCEPTED' && (
                <button onClick={() => setRideRequests((prev) => prev.map((r) => r.id === request.id ? { ...r, status: 'COMPLETED' } : r))} style={{ marginLeft: 8 }}>Complete trip</button>
              )}
            </div>
          ))}
        </div>
      )}

      {service === 'WORKERS' && role === 'WORKER' && (
        <>
          <div style={cardStyle}>
            <h3>Worker Registration</h3>
            <input placeholder="Worker name" value={workerName} onChange={(e) => setWorkerName(e.target.value)} />
            <select value={workerSkill} onChange={(e) => setWorkerSkill(e.target.value)} style={{ marginLeft: 8 }}>
              <option value="electrician">Electrician</option>
              <option value="plumber">Plumber</option>
              <option value="ac technician">AC Technician</option>
            </select>
            <input placeholder="Location" value={workerLocation} onChange={(e) => setWorkerLocation(e.target.value)} style={{ marginLeft: 8 }} />
            <button onClick={registerWorker} style={{ marginLeft: 8 }}>Register</button>
          </div>
          <div style={cardStyle}>
            <h3>Worker Job Alerts</h3>
            {workerJobs.map((job) => (
              <div key={job.id} style={{ border: '1px solid #e5e7eb', borderRadius: 8, padding: 10, marginBottom: 8 }}>
                <strong>{job.skill}</strong> near {job.location} • {job.status}
                {job.status === 'ALERTED' && (
                  <button onClick={() => setWorkerJobs((prev) => prev.map((j) => j.id === job.id ? { ...j, status: 'ACCEPTED', workerId: approvedWorkers[0]?.id } : j))} style={{ marginLeft: 8 }}>Accept work</button>
                )}
                {job.status === 'ACCEPTED' && (
                  <button onClick={() => setWorkerJobs((prev) => prev.map((j) => j.id === job.id ? { ...j, status: 'COMPLETED' } : j))} style={{ marginLeft: 8 }}>Complete work</button>
                )}
              </div>
            ))}
          </div>
        </>
      )}

      {service === 'WORKERS' && role === 'CUSTOMER' && (
        <div style={cardStyle}>
          <h3>Find Nearby Worker</h3>
          <input placeholder="Your name" value={jobCustomerName} onChange={(e) => setJobCustomerName(e.target.value)} />
          <input placeholder="Contact" value={jobCustomerContact} onChange={(e) => setJobCustomerContact(e.target.value)} style={{ marginLeft: 8 }} />
          <select value={findSkill} onChange={(e) => setFindSkill(e.target.value)} style={{ marginLeft: 8 }}>
            <option value="electrician">Electrician</option>
            <option value="plumber">Plumber</option>
            <option value="ac technician">AC Technician</option>
          </select>
          <input placeholder="Nearby location (e.g. Colombo)" value={findLocation} onChange={(e) => setFindLocation(e.target.value)} style={{ marginLeft: 8 }} />
          <button onClick={alertNearbyWorkers} style={{ marginLeft: 8 }}>Alert nearby workers</button>
          <p style={{ marginTop: 8, color: '#4b5563' }}>Matching alerts are sent to all nearby workers with this skill. First accepted worker gets customer details.</p>
        </div>
      )}

      {role === 'ADMIN' && (
        <div style={cardStyle}>
          <h3>Admin Monitoring & Permissions</h3>
          <p>Pending restaurants: {restaurants.filter((r) => r.status === 'PENDING').length}</p>
          <p>Pending delivery riders: {deliveryRiders.filter((r) => r.status === 'PENDING').length}</p>
          <p>Pending workers: {workers.filter((w) => w.status === 'PENDING').length}</p>
          <p>Active food orders: {deliveryOrders.filter((o) => o.status !== 'DELIVERED').length}</p>
          <p>Active rides: {rideRequests.filter((r) => r.status !== 'COMPLETED').length}</p>
          <p>Open worker jobs: {workerJobs.filter((j) => j.status !== 'COMPLETED').length}</p>

          {restaurants.filter((r) => r.status === 'PENDING').map((r) => (
            <div key={r.id}><button onClick={() => setRestaurants((prev) => prev.map((item) => item.id === r.id ? { ...item, status: 'APPROVED' } : item))}>Approve restaurant: {r.name}</button></div>
          ))}
          {workers.filter((w) => w.status === 'PENDING').map((w) => (
            <div key={w.id}><button onClick={() => setWorkers((prev) => prev.map((item) => item.id === w.id ? { ...item, status: 'APPROVED' } : item))}>Approve worker: {w.name} ({w.skill})</button></div>
          ))}
        </div>
      )}
    </div>
  );
};

export default App;
