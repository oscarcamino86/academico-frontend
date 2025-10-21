# E2E quick test script for Carrera and Curso
try {
  Write-Host "=== Carrera E2E ==="
  $ts = [int][double]::Parse((Get-Date -UFormat %s))
  $name = "E2E-Carrera-$ts"
  $body = @{ facultadId = 1; nombre = $name; duracionSemestres = 3 }
  $res = Invoke-RestMethod -Uri 'http://localhost:8080/api/carreras' -Method Post -Body ($body | ConvertTo-Json -Depth 10) -ContentType 'application/json'
  Write-Host "Created Carrera:"; $res | ConvertTo-Json
  $cid = $res.carreraId
  if (-not $cid) { Write-Error "No carreraId returned"; exit 1 }
  Write-Host "Updating Carrera $cid..."
  $up = @{ carreraId = $cid; facultadId = $res.facultadId; nombre = ($name + '-UPD'); duracionSemestres = 4 }
  $ures = Invoke-RestMethod -Uri ("http://localhost:8080/api/carreras/" + $cid) -Method Put -Body ($up | ConvertTo-Json -Depth 10) -ContentType 'application/json'
  Write-Host "Updated Carrera:"; $ures | ConvertTo-Json
  Write-Host "Verify GET:"; (Invoke-RestMethod -Uri ("http://localhost:8080/api/carreras/" + $cid) -Method Get) | ConvertTo-Json
  Write-Host "Deleting Carrera $cid..."
  Invoke-RestMethod -Uri ("http://localhost:8080/api/carreras/" + $cid) -Method Delete
  Write-Host "Deleted Carrera $cid"

  Write-Host "=== Curso E2E ==="
  $ts2 = [int][double]::Parse((Get-Date -UFormat %s))
  $name2 = "E2E-Curso-$ts2"
  $cbody = @{ carreraId = 1; codigo = 'E2E-CRS'; nombre = $name2; creditos = 2; nivelSemestre = 1 }
  $cres = Invoke-RestMethod -Uri 'http://localhost:8080/api/cursos' -Method Post -Body ($cbody | ConvertTo-Json -Depth 10) -ContentType 'application/json'
  Write-Host "Created Curso:"; $cres | ConvertTo-Json
  $crid = $cres.cursoId
  if (-not $crid) { Write-Error "No cursoId returned"; exit 1 }
  Write-Host "Updating Curso $crid..."
  $cup = @{ cursoId = $crid; carreraId = $cres.carreraId; codigo = 'E2E-CRS-UPD'; nombre = ($name2 + '-UPD'); creditos = 3; nivelSemestre = 2 }
  $cupres = Invoke-RestMethod -Uri ("http://localhost:8080/api/cursos/" + $crid) -Method Put -Body ($cup | ConvertTo-Json -Depth 10) -ContentType 'application/json'
  Write-Host "Updated Curso:"; $cupres | ConvertTo-Json
  Write-Host "Verify GET:"; (Invoke-RestMethod -Uri ("http://localhost:8080/api/cursos/" + $crid) -Method Get) | ConvertTo-Json
  Write-Host "Deleting Curso $crid..."
  Invoke-RestMethod -Uri ("http://localhost:8080/api/cursos/" + $crid) -Method Delete
  Write-Host "Deleted Curso $crid"

  Write-Host "E2E tests completed successfully"
} catch {
  Write-Error "Error during E2E: $_"
  exit 1
}