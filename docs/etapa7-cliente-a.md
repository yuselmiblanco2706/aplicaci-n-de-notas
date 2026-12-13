# Etapa 7: Revisión de los datos desde Cliente_A

Topología: Cliente_A (192.168.10.10) → Router (192.168.10.1 / enp0s9 10.0.4.15, NAT)
→ laptop anfitriona (10.0.4.2) → contenedor Docker notas-db (puerto 5433).

## Laptop (Windows, una sola vez)
```powershell
# usuario de solo lectura
Get-Content db\revisor.sql | docker exec -i notas-db psql -U postgres -d notas
# abrir el puerto en el firewall (PowerShell como administrador)
New-NetFirewallRule -DisplayName "PostgreSQL notas" -Direction Inbound -Protocol TCP -LocalPort 5433 -Action Allow
```

## Router
```bash
cat /proc/sys/net/ipv4/ip_forward        # debe ser 1
sudo iptables -t nat -A POSTROUTING -o enp0s9 -j MASQUERADE
nc -zv 10.0.4.2 5433
```

## Cliente_A
```bash
sudo resolvectl dns enp0s3 8.8.8.8 1.1.1.1
sudo apt update && sudo apt install -y postgresql-client
psql -h 10.0.4.2 -p 5433 -U revisor -d notas     # contraseña: revisor123
```

Consultas para la demostración:
```sql
-- cada nota con su dueño
SELECT n.id, u.nombre, n.titulo, n.latitud, n.longitud
FROM notas n JOIN usuarios u ON u.id = n.usuario_id ORDER BY u.nombre, n.id;

-- el revisor no puede modificar: debe responder "permission denied"
DELETE FROM notas WHERE id = 1;
```

O en forma de tabla, con el script `docs/tabla.py`:
```bash
python3 tabla.py                      # todas las notas
python3 tabla.py demo@notas.com       # solo las de un usuario
```
