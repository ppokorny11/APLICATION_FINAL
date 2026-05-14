<?php
namespace App\Modules\StationOld;

use App\Modules\Audit\AuditService;

class StationService
{
    private StationRepository $repo;
    private AuditService $logs;

    public function __construct()
    {
        $this->repo = new StationRepository();
        $this->logs = new AuditService();
    }

    public function getAll(string $search, int $page, int $limit, string $sort, string $dir): array
    {
        return $this->repo->getAll($search, $page, $limit, $sort, $dir);
    }

    public function getById($id)
    {
        return $this->repo->getById($id);   
    }

    public function create($data)
    {
        //$this->logs->insertLog('create_old_station', 
        //'Created old station:'.' '.$data['rok'].' '.$data['id_stanice'].' '.$data['oznaceni_stanice'].''.$data['obec'].''.$data['oblast'].'');
        return $this->repo->create($data);
    }

    public function updateBasic($id, $data)
    {
        //$this->logs->insertLog('updated_old_station_basic', 
        //'Updated old station BASIC: '.'Database ID: '.$id.' - '.$data['rok'].' '.$data['id_stanice'].' '.$data['oznaceni_stanice'].''.$data['obec'].''.$data['oblast'].'');
        return $this->repo->updateBasic($id, $data);
    }

    public function updateSite($id, $data)
    {
        $dataLogs = $this->repo->getById($id); // get current data for logging
        //$this->logs->insertLog('updated_old_station_site',
        //'Updated old station SITE: '.'Database ID: '.$id.' - '.$dataLogs['rok'].' '.$dataLogs['id_stanice'].' '.$dataLogs['oznaceni_stanice'].''.$dataLogs['obec'].''.$dataLogs['oblast'].'');
        return $this->repo->updateSite($id, $data);
    }

    public function updateSoftware($id, $data)
    {
        $dataLogs = $this->repo->getById($id); // get current data for logging
        //$this->logs->insertLog('updated_old_station_software',  
        //'Updated old station SOFTWARE: '.'Database ID: '.$id.' - '.$dataLogs['rok'].' '.$dataLogs['id_stanice'].' '.$dataLogs['oznaceni_stanice'].''.$dataLogs['obec'].''.$dataLogs['oblast'].'');
        return $this->repo->updateSoftware($id, $data);
    }

    public function delete($id)
    {
        $dataLogs = $this->repo->getById($id); // get current data for logging
        //$this->logs->insertLog('deleted_old_station',
        //'Deleted old station: '.'Database ID: '.$id.' - '.$dataLogs['rok'].' '.$dataLogs['id_stanice'].' '.$dataLogs['oznaceni_stanice'].''.$dataLogs['obec'].''.$dataLogs['oblast'].'');
        return $this->repo->delete($id);
    }

}